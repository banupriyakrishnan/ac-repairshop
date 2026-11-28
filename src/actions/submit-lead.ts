"use server";

// "use server" turns every exported function in this file into a Server Action:
// the browser calls it like a normal async function, but Next.js actually sends
// a POST request and runs the code ONLY on the server. Secrets (email API key,
// Sheet webhook) used here never reach the visitor's browser.

import { z } from "zod";

import { copy } from "@/data/copy";
import { generateLeadCode } from "@/lib/lead-code";
import { signLeadCode, verifyLeadCode } from "@/lib/lead-token";
import { emailLead, emailLeadDetails, sheetAppendLead, sheetUpdateLead, toLeadRow } from "@/lib/notify-lead";
import { leadDetailsSchema, leadSchema, serviceOptions } from "@/lib/validations/lead";

export type SubmitLeadResult =
  | { ok: true; leadCode: string; token: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string[] | undefined> };

/** Step 1: save the lead (email + Google Sheet, in parallel). */
export async function submitLead(input: unknown): Promise<SubmitLeadResult> {
  // 1. NEVER trust data from the browser — validate again on the server.
  const parsed = leadSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please check the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }
  const lead = parsed.data;
  const leadCode = generateLeadCode();

  // 2. Honeypot filled → it's a bot. Pretend success so the bot learns nothing.
  if (lead.company) {
    return { ok: true, leadCode, token: signLeadCode(leadCode) };
  }

  // 3. Deliver through BOTH channels at the same time. One working is enough:
  //    the lead is safe. Only if BOTH fail do we show an error — then the visitor
  //    sees our phone number instead of a "Thank you" for a lead nobody received.
  const row = toLeadRow(lead, leadCode);
  const [email, sheet] = await Promise.allSettled([emailLead(lead, row), sheetAppendLead(row)]);

  for (const [channel, r] of [["email", email], ["sheet", sheet]] as const) {
    if (r.status === "rejected") console.error(`[submitLead] ${channel} failed for ${leadCode}:`, r.reason);
  }
  if (email.status === "rejected" && sheet.status === "rejected") {
    // Full lead in the server log (Vercel → Logs) so it can still be recovered by hand.
    console.error("[submitLead] lead NOT delivered:", row);
    return { ok: false, message: copy.form.genericError };
  }

  return { ok: true, leadCode, token: signLeadCode(leadCode) };
}

export type AddDetailsResult = { ok: boolean };

/**
 * Step 2 (optional): area + preferred time for a lead saved in step 1.
 * Never blocks the visitor — on any failure they still reach the thank-you page,
 * because their lead is already saved.
 */
export async function addLeadDetails(input: unknown): Promise<AddDetailsResult> {
  const parsed = leadDetailsSchema.safeParse(input);
  if (!parsed.success) return { ok: false };
  const d = parsed.data;

  if (d.company || !verifyLeadCode(d.leadCode, d.token)) return { ok: false };
  if (!d.area && !d.preferredTime) return { ok: true }; // nothing to add

  const service = serviceOptions.find((o) => o.value === d.service)?.label ?? d.service;
  const results = await Promise.allSettled([
    emailLeadDetails(d, { name: d.name, service }),
    sheetUpdateLead(d),
  ]);
  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`[addLeadDetails] ${i ? "sheet" : "email"} failed for ${d.leadCode}:`, r.reason);
  });
  return { ok: results.some((r) => r.status === "fulfilled") };
}
