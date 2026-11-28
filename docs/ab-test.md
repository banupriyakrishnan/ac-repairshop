# A/B test: `/lp/ac-repair` headline

| | Headline |
|---|---|
| **A** | AC not cooling? Get it fixed at home in Chromepet & Chitlapakkam, with no hidden charges. |
| **B** | ₹99 to find out exactly what's wrong with your AC, and what it costs to fix. |

Everything else on the page is identical. Headlines live in `src/data/ab-tests.ts`.

## How visitors are split
`src/proxy.ts` runs only for `/lp/ac-repair`. A new visitor gets A or B at random (50/50),
remembered for 30 days in the `ab_lp_ac_repair` cookie. The address bar always shows `/lp/ac-repair`.

- Check a variant yourself: `/lp/ac-repair?ab=a` or `?ab=b` (also switches your cookie).
- Use `https://ac-repairshop.vercel.app/lp/ac-repair` as the **Final URL** in Google Ads,
  with auto-tagging on (adds `gclid`) and/or `?utm_source=google&utm_medium=cpc&utm_campaign=…`.

## Where the variant shows up
Every lead from the page has **Form = `lp-ac-repair`** and **A/B variant = `a` or `b`**:
- in the lead email ("Variant: b")
- in the Google Sheet (column "A/B variant")
- in GA4 as the `generate_lead` event with parameter `ab_variant`

Every **visit** also sends `ab_exposure` (parameters `experiment_id`, `ab_variant`).
This is needed because the address bar (and so GA4's page views) always shows
`/lp/ac-repair` for both variants.

## GA4 setup (once)
1. Create a GA4 property → Admin → Data streams → Web → copy the **Measurement ID** (`G-…`).
2. Set `NEXT_PUBLIC_GA_ID=G-…` in Vercel (and `.env.local`), then redeploy.
3. Admin → **Custom definitions** → Create custom dimensions (scope: Event):
   `ab_variant`, `lead_source`, `service`, `experiment_id`.
4. Admin → **Events** → mark `generate_lead` as a **Key event** (= conversion).
   Optionally import it into Google Ads as a conversion.
5. Visitors per variant = `ab_exposure` events, broken down by `ab_variant`.

## Reading the result
Conversion rate per variant = `generate_lead` ÷ `ab_exposure`, each filtered to the same `ab_variant`
(GA4 → Explore → Free form: rows = `ab_variant`, values = event count, filter event name).
The Google Sheet is the backup count of leads per variant.
**Don't stop early.** With ~1–3% conversion you need roughly **300–500 visitors per variant
and at least 2 full weeks** (weekday/weekend patterns) before a difference means anything.
Use any online "A/B test significance calculator" with visitors + leads per variant;
only declare a winner at ≥ 95% confidence. Then make the winner the only headline
(and the homepage H1, if it wins by a lot), and test the next single variable.
