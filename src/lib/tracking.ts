/**
 * Browser-side lead attribution (no cookies, no third parties).
 *
 * captureFirstTouch() runs once when a visit starts (see <FirstTouch /> in the layout)
 * and remembers, for this browser tab session:
 *   landing page, external referrer, utm_* params and gclid (Google Ads click ID).
 * getTracking() is called when a form is submitted and adds the current page and,
 * on the A/B-tested landing page only, the variant that page showed.
 */
import type { Tracking } from "@/lib/validations/lead";

const KEY = "ssc-first-touch";
const PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"] as const;
const LEAD_DONE_KEY = "ssc-lead-submitted";

const clip = (v: string | null | undefined, max: number) => (v ? v.slice(0, max) : undefined);

function read(): Tracking {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
}

export function captureFirstTouch() {
  try {
    const url = new URL(window.location.href);
    const fromAd = PARAMS.some((p) => url.searchParams.has(p));
    // Keep the FIRST touch, unless the visitor arrives again from a new ad/campaign link.
    if (sessionStorage.getItem(KEY) && !fromAd) return;

    const ref = document.referrer && new URL(document.referrer).host !== url.host ? document.referrer : "";
    const t: Tracking = { landingPage: clip(url.pathname, 200), referrer: clip(ref, 300) };
    for (const p of PARAMS) t[p] = clip(url.searchParams.get(p), p === "gclid" ? 200 : 100);
    sessionStorage.setItem(KEY, JSON.stringify(t));
  } catch {
    /* storage blocked (private mode) — tracking is a nice-to-have, never break the page */
  }
}

/**
 * `variant` is passed ONLY by the A/B landing page (it knows which headline it rendered).
 * Leads from other pages carry no variant, so test results stay clean even if the
 * visitor saw the landing page earlier.
 */
export function getTracking(overrides: { variant?: string } = {}): Tracking {
  return {
    ...read(),
    page: clip(window.location.pathname, 200),
    variant: clip(overrides.variant, 20),
  };
}

/** Remember that this visitor already sent a lead (the exit pop-up then stays quiet). */
export function markLeadSubmitted() {
  try {
    sessionStorage.setItem(LEAD_DONE_KEY, "1");
  } catch {}
}

export function hasSubmittedLead() {
  try {
    return sessionStorage.getItem(LEAD_DONE_KEY) === "1";
  } catch {
    return false;
  }
}
