"use server";

// "use server" turns every exported function in this file into a Server Action:
// the browser calls it like a normal async function, but Next.js actually sends
// a POST request and runs the code ONLY on the server. Secrets (database URL,
// email API key) used here never reach the visitor's browser.

import { z } from "zod";

import { copy } from "@/data/copy";
import { generateLeadCode } from "@/lib/lead-code";
import { emailLead } from "@/lib/notify-lead";
import { leadSchema } from "@/lib/validations/lead";

export type SubmitLeadResult =
  | { ok: true; leadCode: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string[] | undefined> };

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

  // 2. Honeypot filled → it's a bot. Pretend success so the bot learns nothing.
  if (lead.company) {
    return { ok: true, leadCode: generateLeadCode() };
  }

  // 3. Deliver the lead to the business. If delivery fails we must NOT show
  //    "Thank you" — the customer would wait for a call that never comes.
  //    Instead they see an error with our phone number, and their typed values stay.
  const leadCode = generateLeadCode();
  try {
    await emailLead(lead, leadCode);
  } catch (err) {
    // Lead details go to the server log (Vercel → Logs) so they can still be recovered.
    console.error("[submitLead] lead NOT delivered:", err, { leadCode, ...lead });
    return { ok: false, message: copy.form.genericError };
  }

  return { ok: true, leadCode };
}
