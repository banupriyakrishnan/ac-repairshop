/**
 * GA4 events (browser only). Every call is a safe no-op when GA4 isn't set up
 * (NEXT_PUBLIC_GA_ID empty) or blocked by an ad blocker.
 *
 * NEVER send personal data (name, phone, email) to Google Analytics.
 */
type Gtag = (command: "event", name: string, params: Record<string, string | number | undefined>) => void;

function gtag(): Gtag | undefined {
  return typeof window === "undefined" ? undefined : (window as unknown as { gtag?: Gtag }).gtag;
}

/**
 * GA4 recommended event `generate_lead`, sent once per saved lead (after step 1).
 * Mark it as a Key event in GA4 (Admin → Events) and import it into Google Ads.
 * `ab_variant` / `lead_source` / `service` need custom dimensions in GA4 to show in reports.
 */
export function trackGenerateLead(p: { source: string; variant?: string; service?: string }) {
  gtag()?.("event", "generate_lead", {
    lead_source: p.source,
    ab_variant: p.variant || "none",
    service: p.service,
    page_path: window.location.pathname,
  });
}

/**
 * "This visitor saw variant X". Needed because the proxy REWRITES /lp/ac-repair,
 * so GA4 page views always show /lp/ac-repair and can't tell A from B.
 * Conversion rate per variant = generate_lead ÷ ab_exposure (same ab_variant).
 */
export function trackAbExposure(p: { experiment: string; variant: string }) {
  gtag()?.("event", "ab_exposure", { experiment_id: p.experiment, ab_variant: p.variant });
}
