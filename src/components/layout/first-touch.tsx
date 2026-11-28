"use client";

import { useEffect } from "react";

import { captureFirstTouch } from "@/lib/tracking";

/** Records where this visit came from (UTMs, gclid, landing page). Renders nothing. */
export function FirstTouch() {
  useEffect(() => {
    captureFirstTouch();
  }, []);
  return null;
}
