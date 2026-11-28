import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Step 2 of the form may only add details to the lead the SAME visitor just created.
 * After step 1 the server returns token = HMAC(leadCode); step 2 must send it back.
 * Nobody can guess a token for someone else's booking ID without the secret.
 */
function secret() {
  return process.env.SHEET_WEBHOOK_SECRET || process.env.RESEND_API_KEY || "dev-only-secret";
}

export function signLeadCode(leadCode: string) {
  return createHmac("sha256", secret()).update(leadCode).digest("base64url").slice(0, 32);
}

export function verifyLeadCode(leadCode: string, token: string) {
  const expected = Buffer.from(signLeadCode(leadCode));
  const given = Buffer.from(token);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
