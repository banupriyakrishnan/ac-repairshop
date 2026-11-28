/**
 * Trust figures shown in the hero (and, from Phase 4, the trust bar).
 *
 * ONLY real numbers from the client. Leave a value as `null` and it is simply
 * not shown on the live site — never guess or round up.
 *
 * TODO(confirm): get each figure from the client.
 *   googleRating      e.g. 4.8   (from the Google Business Profile)
 *   googleReviewCount e.g. 126   (shown next to the rating)
 *   yearsInBusiness   e.g. 12    (shown as "12+ years")
 *   acsServiced       e.g. 5000  (shown as "5,000+ ACs serviced")
 */
export const trustStats: {
  googleRating: number | null;
  googleReviewCount: number | null;
  yearsInBusiness: number | null;
  acsServiced: number | null;
} = {
  googleRating: null,
  googleReviewCount: null,
  yearsInBusiness: null,
  acsServiced: null,
};

const inr = new Intl.NumberFormat("en-IN");

/** The figures that exist, as short display strings (empty list = show nothing). */
export function trustHintParts() {
  const s = trustStats;
  const parts: string[] = [];
  if (s.googleRating !== null) {
    parts.push(
      `${s.googleRating.toFixed(1)} on Google` +
        (s.googleReviewCount !== null ? ` (${inr.format(s.googleReviewCount)} reviews)` : ""),
    );
  }
  if (s.yearsInBusiness !== null) parts.push(`${s.yearsInBusiness}+ years`);
  if (s.acsServiced !== null) parts.push(`${inr.format(s.acsServiced)}+ ACs serviced`);
  return parts;
}
