/**
 * Customer reviews — ONLY real ones, copied from the client's Google Business Profile.
 *
 * RULES (misleading reviews break consumer law and Google's policies):
 *  - Never invent, merge, "improve" or translate-and-rewrite a review.
 *  - `text` is the review word for word (fix nothing but obvious typos you'd fix in a quote).
 *  - `result` and `excerpt` must be WORD-FOR-WORD pieces of `text`, not a summary.
 *  - Use the name exactly as shown on Google (first name + initial is fine).
 *  - `area` only if the review or the client's job records say so.
 *
 * While the list is empty, every review block on the site hides itself
 * (in `npm run dev` a dashed TODO box shows where it will appear).
 *
 * Example of the shape (NOT a real review — do not publish):
 *   {
 *     name: "Priya S.",
 *     area: "Chromepet",
 *     rating: 5,
 *     result: "cooling like new",                       // headline, quoted from text
 *     excerpt: "Explained the cost first, cooling like new.", // ≤ 120 chars, shown next to forms
 *     text: "…full review exactly as on Google…",
 *     date: "2026-05",
 *   },
 */
export type Testimonial = {
  name: string;
  area?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** The specific result, quoted from `text` (shown as the card's headline). */
  result?: string;
  /** Short word-for-word excerpt (≤ 120 chars) for the mini reviews next to forms. */
  excerpt?: string;
  text: string;
  /** "YYYY-MM" — when the review was posted. */
  date?: string;
  source: "Google";
};

// TODO(client): paste real Google reviews here.
export const testimonials: Testimonial[] = [];

/** Up to `n` short quotes for next to forms: the excerpt, or the full text if it's already short. */
export function shortTestimonials(n = 2) {
  return testimonials
    .map((t) => ({ ...t, quote: t.excerpt ?? (t.text.length <= 140 ? t.text : null) }))
    .filter((t): t is Testimonial & { quote: string } => t.quote !== null)
    .slice(0, n);
}
