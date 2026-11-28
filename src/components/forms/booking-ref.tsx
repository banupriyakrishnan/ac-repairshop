"use client";

import { useSearchParams } from "next/navigation";

import { WhatsAppButton } from "@/components/shared/cta-buttons";
import { copy } from "@/data/copy";
import { leadCodeSchema } from "@/lib/validations/lead";

/** Reads ?ref=SSC-… (only a valid-looking booking ID is ever shown). */
function useBookingRef() {
  const ref = useSearchParams().get("ref") ?? "";
  return leadCodeSchema.safeParse(ref).success ? ref : null;
}

export function BookingRef() {
  const ref = useBookingRef();
  if (!ref) return null;
  return (
    <div className="mx-auto mt-8 max-w-xs rounded-xl border-2 border-dashed border-primary/30 bg-secondary px-4 py-3">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{copy.thankYou.bookingId}</p>
      <p className="mt-1 font-mono text-2xl font-bold tracking-wide text-primary">{ref}</p>
      <p className="mt-1 text-xs text-muted-foreground">{copy.thankYou.bookingIdHint}</p>
    </div>
  );
}

/** WhatsApp button that quotes the booking ID when we have one. */
export function BookingWhatsAppButton({ className }: { className?: string }) {
  const ref = useBookingRef();
  return <WhatsAppButton className={className} message={ref ? copy.thankYou.whatsapp(ref) : undefined} />;
}
