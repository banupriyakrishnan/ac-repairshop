import { cacheLife } from "next/cache";
import { CalendarClock } from "lucide-react";

import { copy } from "@/data/copy";
import { offer } from "@/data/offer";
import { todayIST } from "@/lib/validations/lead";

/** "2027-05-31" → "31 May" */
function shortDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}

/**
 * Thin offer strip above the header, only while a REAL offer is running
 * (src/data/offer.ts). It states the end date plainly; no countdown.
 *
 * Cache Components: reading today's date must be cached; "hours" means the
 * banner disappears within about an hour after the end date passes.
 */
export async function OfferBanner() {
  "use cache";
  cacheLife("hours");

  if (!offer) return null;
  const today = todayIST();
  if (today < offer.startsOn || today > offer.endsOn) return null;

  return (
    <div className="bg-secondary text-secondary-foreground">
      <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2 gap-y-0.5 px-4 py-2 text-center text-sm">
        <CalendarClock aria-hidden="true" className="size-4 shrink-0" />
        <strong>{offer.title}:</strong> {offer.details}.
        <span className="font-semibold">{copy.offer.ends(shortDate(offer.endsOn))}</span>
      </p>
    </div>
  );
}
