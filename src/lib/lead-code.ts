import { randomInt } from "node:crypto";

/**
 * Human-friendly booking ID, e.g. "SSC-20261115-4827".
 * Easy to read out on a phone call or type into WhatsApp.
 * (SSC = Sri Sai Cooling.) The database will also have a UNIQUE constraint
 * on this column in Phase 9, so a rare clash can be detected and retried.
 */
export function generateLeadCode(now = new Date()) {
  const ymd = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" })
    .format(now)
    .replaceAll("-", "");
  const rand = randomInt(1000, 10000); // cryptographically random 4 digits
  return `SSC-${ymd}-${rand}`;
}
