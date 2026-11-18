export type Testimonial = {
  name: string;
  area?: string;
  text: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  source: "Google" | "Customer"; // where the review came from
};

/**
 * ONLY add reviews the client has verified (ideally copied from their
 * Google Business Profile with the customer's public name).
 * Never invent reviews — it is misleading and violates Google's policies.
 *
 * The testimonials section on the homepage hides itself while this is empty.
 */
export const testimonials: Testimonial[] = [];
