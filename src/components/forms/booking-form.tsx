"use client";

import { useSearchParams } from "next/navigation";

import { areaOptions, serviceOptions } from "@/lib/validations/lead";
import { LeadForm } from "./lead-form";

/**
 * Full booking form. Reads ?service=…&area=… from the URL so links like
 * /book-service?service=ac-gas-filling arrive with the service pre-selected.
 * useSearchParams() needs a <Suspense> parent (search params are only known
 * at request time) — see book-service/page.tsx.
 */
export function BookingForm() {
  const params = useSearchParams();
  const service = params.get("service") ?? "";
  const area = params.get("area") ?? "";

  // Only accept known values (never trust URL input)
  const defaultService = serviceOptions.some((o) => o.value === service) ? service : "";
  const defaultArea = areaOptions.some((o) => o.value === area) ? area : "";

  return <LeadForm variant="full" source="booking" defaultService={defaultService} defaultArea={defaultArea} />;
}
