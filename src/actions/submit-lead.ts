"use server";

// "use server" turns every exported function in this file into a Server Action:
// the browser calls it like a normal async function, but Next.js actually sends
// a POST request and runs the code ONLY on the server. Secrets (database URL,
// email API key) used here never reach the visitor's browser.

import { z } from "zod";

import { generateLeadCode } from "@/lib/lead-code";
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

  // 3. PHASE 9: duplicate/spam check + save to database (SQLite / Turso).
  // 4. PHASE 11: email notification to the business owner.
  const leadCode = generateLeadCode();
  console.log("[submitLead] valid lead received (not saved yet — Phase 9):", {
    leadCode,
    ...lead,
  });

  return { ok: true, leadCode };
}
