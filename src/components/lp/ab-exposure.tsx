"use client";

import { useEffect } from "react";

import { trackAbExposure } from "@/lib/analytics";

/**
 * Sends the GA4 `ab_exposure` event once per page load. GA4's script loads
 * "afterInteractive", so if gtag isn't ready yet we retry briefly.
 */
export function AbExposure({ experiment, variant }: { experiment: string; variant: string }) {
  useEffect(() => {
    let tries = 0;
    const timer = setInterval(() => {
      const ready = typeof (window as unknown as { gtag?: unknown }).gtag === "function";
      if (ready) trackAbExposure({ experiment, variant });
      if (ready || ++tries >= 20) clearInterval(timer); // give up after ~10s (GA blocked / not configured)
    }, 500);
    return () => clearInterval(timer);
  }, [experiment, variant]);
  return null;
}
