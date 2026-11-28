/**
 * A/B test on the Google Ads landing page /lp/ac-repair.
 *
 * ONE variable only: the headline. Everything else on /lp/ac-repair-a and -b is identical,
 * so any difference in conversion rate comes from the headline.
 *
 * How it works:
 *  1. src/proxy.ts gives each new visitor of /lp/ac-repair a 50/50 random variant,
 *     remembers it in a 30-day cookie, and shows /lp/ac-repair-a or -b (URL stays the same).
 *  2. Every lead from the page carries source = "lp-ac-repair" and variant = "a" | "b"
 *     (email, Google Sheet, and the GA4 `generate_lead` event).
 *  3. Compare leads ÷ visitors per variant in GA4 (see docs/ab-test.md).
 *
 * QA: open /lp/ac-repair?ab=a or ?ab=b to force (and keep) a variant.
 * IMPORTANT: if you rename the cookie, change it in src/proxy.ts too (proxy can't import this file).
 */
export type AbVariant = "a" | "b";

export const lpAcRepairTest = {
  id: "lp-ac-repair-headline",
  cookie: "ab_lp_ac_repair",
  headlines: {
    // A = the homepage hero H1 (option #4, Phase 1)
    a: {
      question: "AC not cooling?",
      text: "Get it fixed at home in Chromepet & Chitlapakkam, with no hidden charges.",
    },
    // B = option #9 (Phase 1 list): leads with the ₹99 offer and the "what will it cost?" worry
    b: {
      question: null,
      text: "₹99 to find out exactly what's wrong with your AC, and what it costs to fix.",
    },
  },
} as const satisfies {
  id: string;
  cookie: string;
  headlines: Record<AbVariant, { question: string | null; text: string }>;
};
