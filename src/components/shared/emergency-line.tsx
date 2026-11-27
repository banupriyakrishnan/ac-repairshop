import { Siren } from "lucide-react";

import { business, formatPhone, telHref } from "@/data/business";
import { copy } from "@/data/copy";
import { cn } from "@/lib/utils";

/**
 * Urgent call-out for the emergency number. Used in the hero, the CTA band,
 * the service-page sidebar and the 404 page, so a visitor with a broken-down AC
 * always sees the fastest way to reach us.
 */
export function EmergencyLine({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <a
      href={telHref(business.phones.emergency)}
      aria-label={copy.emergency.callAria}
      className={cn(
        "group flex items-center gap-3 rounded-2xl border-2 px-4 py-3 transition-colors",
        tone === "dark"
          ? "border-cta/60 bg-cta/15 text-white hover:bg-cta/25"
          : "border-cta/40 bg-cta/10 text-foreground hover:bg-cta/15",
        className,
      )}
    >
      <span className="flex size-10 shrink-0 animate-pulse items-center justify-center rounded-full bg-cta text-cta-foreground">
        <Siren className="size-5" />
      </span>
      <span className="leading-tight">
        <span className={cn("block text-sm", tone === "dark" ? "text-white/80" : "text-muted-foreground")}>
          {copy.emergency.short}
        </span>
        <span className="block text-lg font-extrabold group-hover:underline">
          {formatPhone(business.phones.emergency)}
        </span>
      </span>
    </a>
  );
}
