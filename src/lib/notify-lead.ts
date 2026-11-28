import "server-only"; // build fails if a Client Component ever imports this file

import { Resend } from "resend";

import { formatPhone } from "@/data/business";
import {
  acTypeOptions,
  areaOptions,
  serviceOptions,
  timeSlotOptions,
  type LeadData,
  type LeadDetails,
} from "@/lib/validations/lead";

/**
 * Delivers leads to the business through TWO independent channels:
 *   1. Email via Resend          → owner's inbox / phone notification
 *   2. Google Sheet via webhook  → permanent list of every lead
 *
 * Env vars (in .env.local AND in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY       from https://resend.com/api-keys
 *   LEAD_EMAIL           where leads go, e.g. the owner's Gmail
 *   LEAD_FROM            optional; leave unset until your domain is verified in Resend
 *                        ("onboarding@resend.dev" can ONLY send to your own Resend login email)
 *   SHEET_WEBHOOK_URL    the Apps Script "Web app" URL (see docs/google-sheet-setup.md)
 *   SHEET_WEBHOOK_SECRET the same random secret you put in the Apps Script
 */

export class NotConfiguredError extends Error {}

const labelOf = (opts: { value: string; label: string }[], value?: string) =>
  value ? (opts.find((o) => o.value === value)?.label ?? value) : "";

export function istNow(date = new Date()) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

/** One flat, human-readable record — the same shape goes to the email and the Sheet. */
export function toLeadRow(lead: LeadData, leadCode: string, receivedAt = new Date()) {
  const t = lead.tracking ?? {};
  return {
    time: istNow(receivedAt),
    leadCode,
    name: lead.name,
    phone: formatPhone(lead.phone),
    service: labelOf(serviceOptions, lead.service),
    area: labelOf(areaOptions, lead.area),
    preferredTime: labelOf(timeSlotOptions, lead.preferredTime),
    preferredDate: lead.preferredDate ?? "",
    acType: labelOf(acTypeOptions, lead.acType),
    message: lead.message ?? "",
    email: lead.email ?? "",
    source: lead.source,
    page: t.page ?? "",
    landingPage: t.landingPage ?? "",
    referrer: t.referrer ?? "",
    utm_source: t.utm_source ?? "",
    utm_medium: t.utm_medium ?? "",
    utm_campaign: t.utm_campaign ?? "",
    utm_term: t.utm_term ?? "",
    utm_content: t.utm_content ?? "",
    gclid: t.gclid ?? "",
    variant: t.variant ?? "",
  };
}
export type LeadRow = ReturnType<typeof toLeadRow>;

/* ---------------------------------------------------------------- email */

function resendConfig() {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_EMAIL;
  if (!apiKey || !to) throw new NotConfiguredError("RESEND_API_KEY or LEAD_EMAIL is not set");
  return {
    resend: new Resend(apiKey),
    to,
    from: process.env.LEAD_FROM || "Sri Sai Leads <onboarding@resend.dev>",
  };
}

const subjectFor = (name: string, service: string) => `New lead: ${name} · ${service}`;

export async function emailLead(lead: LeadData, row: LeadRow) {
  const { resend, to, from } = resendConfig();
  const phone10 = lead.phone;

  const opt = (show: unknown, line: string) => (show ? line : null); // null = leave the line out
  const lines = [
    `Name:     ${row.name}`,
    `Mobile:   ${row.phone}   (tap to call: tel:+91${phone10})`,
    `Service:  ${row.service}`,
    opt(row.area, `Area:     ${row.area}`),
    opt(row.acType, `AC type:  ${row.acType}`),
    opt(row.preferredDate || row.preferredTime, `When:     ${row.preferredDate} ${row.preferredTime}`.trim()),
    opt(row.email, `Email:    ${row.email}`),
    opt(row.message, `\nProblem:\n${row.message}`),
    "",
    `Booking ID: ${row.leadCode}`,
    `Received:   ${row.time} IST`,
    `Form:       ${row.source}  on  ${row.page || "?"}`,
    opt(row.utm_source, `Campaign:   ${[row.utm_source, row.utm_medium, row.utm_campaign].filter(Boolean).join(" / ")}`),
    opt(row.gclid, "Google Ads: yes (gclid)"),
    opt(row.variant, `Variant:    ${row.variant}`),
    opt(row.referrer, `Referrer:   ${row.referrer}`),
    "",
    "(Area / preferred time may follow in a second email if the customer adds them.)",
  ].filter((l) => l !== null);

  const { error } = await resend.emails.send(
    {
      from,
      to,
      replyTo: lead.email || undefined,
      subject: subjectFor(row.name, row.service),
      text: lines.join("\n"),
    },
    { idempotencyKey: `lead-${row.leadCode}` }, // a retried request never emails twice
  );
  if (error) throw new Error(`Resend: ${error.name}: ${error.message}`);
}

/** Step 2 details. "Re: <same subject>" so Gmail threads it under the first email. */
export async function emailLeadDetails(d: LeadDetails, lead: { name: string; service: string }) {
  const { resend, to, from } = resendConfig();
  const lines = [
    `Extra details for booking ${d.leadCode}:`,
    "",
    d.area ? `Area:     ${labelOf(areaOptions, d.area)}` : null,
    d.preferredTime ? `When:     ${labelOf(timeSlotOptions, d.preferredTime)}` : null,
  ].filter((l) => l !== null);

  const { error } = await resend.emails.send(
    { from, to, subject: `Re: ${subjectFor(lead.name, lead.service)}`, text: lines.join("\n") },
    { idempotencyKey: `lead-details-${d.leadCode}` },
  );
  if (error) throw new Error(`Resend: ${error.name}: ${error.message}`);
}

/* ---------------------------------------------------------------- Google Sheet */

async function postToSheet(body: Record<string, unknown>) {
  const url = process.env.SHEET_WEBHOOK_URL;
  const secret = process.env.SHEET_WEBHOOK_SECRET;
  if (!url || !secret) throw new NotConfiguredError("SHEET_WEBHOOK_URL or SHEET_WEBHOOK_SECRET is not set");

  // Apps Script answers with a redirect to the result; fetch follows it.
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" }, // Apps Script reads e.postData.contents
    body: JSON.stringify({ ...body, secret }),
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });
  const text = await res.text();
  let json: { ok?: boolean; error?: string } = {};
  try {
    json = JSON.parse(text);
  } catch {
    /* not JSON → handled below */
  }
  if (!res.ok || !json.ok) {
    throw new Error(`Sheet webhook: HTTP ${res.status} ${json.error ?? text.slice(0, 200)}`);
  }
}

export function sheetAppendLead(row: LeadRow) {
  return postToSheet({ action: "append", row });
}

export function sheetUpdateLead(d: LeadDetails) {
  return postToSheet({
    action: "update",
    leadCode: d.leadCode,
    fields: {
      area: labelOf(areaOptions, d.area),
      preferredTime: labelOf(timeSlotOptions, d.preferredTime),
    },
  });
}
