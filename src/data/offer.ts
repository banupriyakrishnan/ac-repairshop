/**
 * Seasonal offer banner — HONEST URGENCY ONLY.
 *
 * Rules:
 *  - Only a real offer the client will honour, with a real end date.
 *  - No countdown timers, no "only 2 slots left", no offer that silently restarts.
 *  - The banner shows from `startsOn` to `endsOn` (inclusive, India time) and then
 *    disappears on its own (checked every hour). Expired offers are never shown.
 *
 * Example (NOT a real offer):
 *   export const offer: Offer | null = {
 *     title: "Summer service offer",
 *     details: "General service for split ACs at ₹499",
 *     startsOn: "2027-03-01",
 *     endsOn: "2027-05-31",
 *   };
 */
export type Offer = {
  title: string;
  details: string;
  startsOn: string; // "YYYY-MM-DD"
  endsOn: string; // "YYYY-MM-DD" — required: no open-ended "limited time" offers
};

// TODO(client): a real seasonal offer with its end date, or leave null.
export const offer: Offer | null = null;
