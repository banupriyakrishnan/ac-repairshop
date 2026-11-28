import "server-only"; // build fails if a Client Component ever imports this file

import { Resend } from "resend";

import { formatPhone } from "@/data/business";
import { areaOptions, serviceOptions, type LeadData } from "@/lib/validations/lead";

/**
 * Sends the business owner an email for every new lead (via Resend).
 *
 * Env vars (in .env.local AND in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY  – from https://resend.com/api-keys
 *   LEAD_EMAIL      – where leads go, e.g. the owner's Gmail
 *   LEAD_FROM       – optional. Until you verify your own domain in Resend, leave it
 *                     unset: "onboarding@resend.dev" is used, which can ONLY send to
 *                     the email address you signed up to Resend with.
 */

const labelOf = (opts: { value: string; label: string }[], value?: string) =>
  opts.find((o) => o.value === value)?.label ?? value ?? "";

export class LeadNotConfiguredError extends Error {}

export async function emailLead(lead: LeadData, leadCode: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_EMAIL;
  if (!apiKey || !to) {
    throw new LeadNotConfiguredError("RESEND_API_KEY or LEAD_EMAIL is not set");
  }

  const area = labelOf(areaOptions, lead.area);
  const service = labelOf(serviceOptions, lead.service);
  const time = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date());

  const lines = [
    `Name:     ${lead.name}`,
    `Mobile:   ${formatPhone(lead.phone)}  (tap to call: tel:+91${lead.phone})`,
    `Area:     ${area}`,
    `Service:  ${service}`,
    lead.acType && `AC type:  ${lead.acType}`,
    lead.preferredDate && `Date:     ${lead.preferredDate} ${lead.preferredTime ?? ""}`,
    lead.email && `Email:    ${lead.email}`,
    lead.message && `\nProblem:\n${lead.message}`,
    ``,
    `Booking ID: ${leadCode}`,
    `Form:       ${lead.source}`,
    `Received:   ${time} IST`,
  ].filter(Boolean);

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send(
    {
      from: process.env.LEAD_FROM || "Sri Sai Leads <onboarding@resend.dev>",
      to,
      replyTo: lead.email || undefined,
      subject: `New lead: ${lead.name} · ${service} · ${area}`,
      text: lines.join("\n"),
    },
    // Same lead never emails twice, even if the request is retried.
    { idempotencyKey: `lead-${leadCode}` },
  );
  if (error) throw new Error(`Resend: ${error.name}: ${error.message}`);
}
