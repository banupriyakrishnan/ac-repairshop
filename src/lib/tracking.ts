/**
 * Browser-side lead attribution (no cookies, no third parties).
 *
 * captureFirstTouch() runs once when a visit starts (see <FirstTouch /> in the layout)
 * and remembers, for this browser tab session:
 *   landing page, external referrer, utm_* params and gclid (Google Ads click ID).
 * getTracking() is called when a form is submitted and adds the current page and
 * the A/B variant (Phase 6 sets the "ab_variant" cookie).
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

function cookie(name: string) {
  return document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))?.[1];
}

export function getTracking(): Tracking {
  return {
    ...read(),
    page: clip(window.location.pathname, 200),
    variant: clip(cookie("ab_variant"), 20),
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
