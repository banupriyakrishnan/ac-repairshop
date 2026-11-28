import { Siren } from "lucide-react";

import { business, formatPhone, telHref } from "@/data/business";
import { copy } from "@/data/copy";
import { cn } from "@/lib/utils";

/**
 * Emergency number, kept separate from the main service number.
 * Deliberately calm (no orange, no pulse): orange is reserved for the primary CTA,
 * and a loud second phone number splits clicks away from it.
 */
export function EmergencyLine({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <a
      href={telHref(business.phones.emergency)}
      aria-label={copy.emergency.callAria}
      className={cn(
        "group flex items-center gap-3 rounded-2xl border px-4 py-3 transition-colors",
        tone === "dark"
          ? "border-white/20 bg-white/5 text-white hover:bg-white/10"
          : "border-border bg-muted/60 text-foreground hover:bg-muted",
        className,
      )}
    >
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-full",
          tone === "dark" ? "bg-white/10 text-sky-300" : "bg-secondary text-primary",
        )}
      >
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

/** One-line version for hero / CTA band: "Emergency line: +91 99414 96226" (48px tap target). */
export function EmergencyLink({ className }: { className?: string }) {
  return (
    <a
      href={telHref(business.phones.emergency)}
      aria-label={copy.emergency.callAria}
      className={cn(
        "inline-flex min-h-12 items-center gap-2 text-sm text-muted-foreground hover:text-foreground on-dark:text-white/75 on-dark:hover:text-white",
        className,
      )}
    >
      <Siren aria-hidden="true" className="size-4 shrink-0 text-primary on-dark:text-sky-300" />
      <span className="sm:hidden">{copy.hero.emergencyLabelShort}</span>
      <span className="hidden sm:inline">{copy.hero.emergencyLabel}</span>
      <span className="whitespace-nowrap font-bold text-foreground underline underline-offset-4 on-dark:text-white">
        {formatPhone(business.phones.emergency)}
      </span>
    </a>
  );
}
