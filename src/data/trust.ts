import { areas } from "./areas";
import { business } from "./business";

/**
 * Trust figures (hero hint, trust bar, star rating near CTAs).
 *
 * ONLY real numbers from the client. Leave a value as `null` and it is simply
 * not shown on the live site — never guess or round up.
 *
 * TODO(confirm): get each figure from the client.
 *   googleRating      e.g. 4.8   (from the Google Business Profile, as shown there)
 *   googleReviewCount e.g. 126   (shown next to the rating)
 *   googleReviewsUrl  the "Reviews" link of the Google Business Profile
 *   yearsInBusiness   e.g. 12    (shown as "12+ years")
 *   acsServiced       e.g. 5000  (shown as "5,000+ ACs serviced")
 */
export const trustStats: {
  googleRating: number | null;
  googleReviewCount: number | null;
  googleReviewsUrl: string | null;
  yearsInBusiness: number | null;
  acsServiced: number | null;
} = {
  googleRating: null,
  googleReviewCount: null,
  googleReviewsUrl: null,
  yearsInBusiness: null,
  acsServiced: null,
};

const inr = new Intl.NumberFormat("en-IN");

/** "4.8 on Google (126 reviews)" or null when the rating isn't confirmed. */
export function ratingText() {
  const s = trustStats;
  if (s.googleRating === null) return null;
  return (
    `${s.googleRating.toFixed(1)} on Google` +
    (s.googleReviewCount !== null ? ` (${inr.format(s.googleReviewCount)} reviews)` : "")
  );
}

/** The figures that exist, as short display strings (empty list = show nothing). */
export function trustHintParts() {
  const s = trustStats;
  const parts: string[] = [];
  const rating = ratingText();
  if (rating) parts.push(rating);
  if (s.yearsInBusiness !== null) parts.push(`${s.yearsInBusiness}+ years`);
  if (s.acsServiced !== null) parts.push(`${inr.format(s.acsServiced)}+ ACs serviced`);
  return parts;
}

export type TrustBarItem = { value: string; label: string; kind: "rating" | "years" | "jobs" | "areas" | "fact" };

/**
 * Exactly 4 items for the trust bar under the hero.
 * Real figures first (rating, years, ACs serviced, area count); any gaps are
 * filled with plain facts the site already states — never with guessed numbers.
 */
export function trustBarItems(): TrustBarItem[] {
  const s = trustStats;
  const items: TrustBarItem[] = [];
  if (s.googleRating !== null) {
    items.push({
      kind: "rating",
      value: s.googleRating.toFixed(1),
      label: s.googleReviewCount !== null ? `Google rating · ${inr.format(s.googleReviewCount)} reviews` : "Google rating",
    });
  }
  if (s.yearsInBusiness !== null) items.push({ kind: "years", value: `${s.yearsInBusiness}+`, label: "years in business" });
  if (s.acsServiced !== null) items.push({ kind: "jobs", value: `${inr.format(s.acsServiced)}+`, label: "ACs serviced" });
  items.push({ kind: "areas", value: String(areas.length), label: "areas in South Chennai" });

  const facts: TrustBarItem[] = [
    { kind: "fact", value: `₹${business.inspectionCharge}`, label: "doorstep inspection" },
    { kind: "fact", value: "Cost first", label: "told before any work" },
    { kind: "fact", value: business.hours.label, label: "working days" },
  ];
  for (const f of facts) if (items.length < 4) items.push(f);
  return items;
}
