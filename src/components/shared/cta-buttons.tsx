import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { business, formatPhone, telHref, whatsappHref } from "@/data/business";
import { copy } from "@/data/copy";
import { cn } from "@/lib/utils";
import { RatingNote } from "./rating";

type Size = "default" | "lg" | "xl";

/**
 * Reusable lead-generation buttons.
 * `asChild` lets the shadcn Button style a real <a>/<Link>, so the
 * buttons stay accessible links (right-click, long-press to copy number, etc.).
 *
 * ONE-ACCENT RULE (Phase 2):
 *   BookButton  = the primary CTA → the ONLY orange (`cta`) button.
 *   CallButton / WhatsAppButton = secondary → calm outline buttons.
 * Inside a dark section marked class="on-dark", the outline buttons switch to
 * a white-on-dark style automatically (see the `on-dark` variant in globals.css).
 */

const secondaryClass =
  "border-input bg-white font-semibold text-foreground hover:bg-muted " +
  "on-dark:border-white/40 on-dark:bg-white/5 on-dark:text-white on-dark:hover:bg-white/15 on-dark:hover:text-white";

export function CallButton({
  size = "xl",
  showNumber = false,
  className,
}: {
  size?: Size;
  showNumber?: boolean;
  className?: string;
}) {
  return (
    <Button asChild variant="outline" size={size} className={cn(secondaryClass, className)}>
      <a href={telHref()} aria-label={copy.common.callAria}>
        <Phone className="text-primary on-dark:text-sky-300" />
        {showNumber ? formatPhone(business.phones.primary) : copy.common.callNow}
      </a>
    </Button>
  );
}

export function WhatsAppButton({
  size = "xl",
  message,
  className,
}: {
  size?: Size;
  message?: string;
  className?: string;
}) {
  return (
    <Button asChild variant="outline" size={size} className={cn(secondaryClass, className)}>
      <a href={whatsappHref(message ?? copy.whatsappText.general)} target="_blank" rel="noopener noreferrer">
        {/* WhatsApp's own green, on its own logo only — recognisable without competing */}
        <WhatsAppIcon className="size-5 text-[#25D366]" />
        {copy.common.whatsapp}
      </a>
    </Button>
  );
}

/** THE primary CTA: "Book My ₹99 Inspection". */
export function BookButton({
  size = "xl",
  label,
  href,
  service,
  area,
  className,
}: {
  size?: Size;
  label?: string;
  /** Override the target, e.g. "#book" to scroll to the form already on the page. */
  href?: string;
  service?: string; // pre-select a service on the booking form
  area?: string; // pre-select an area on the booking form
  className?: string;
}) {
  const query = new URLSearchParams();
  if (service) query.set("service", service);
  if (area) query.set("area", area);
  const path = "/book-service";

  return (
    <Button asChild variant="cta" size={size} className={className}>
      <Link href={href ?? (query.size ? `${path}?${query}` : path)}>
        <CalendarCheck />
        {label ?? copy.cta.primary}
      </Link>
    </Button>
  );
}

/** Primary CTA + a quiet "or call +91 …" line. Used between homepage sections. */
export function InlineCta({ href, className }: { href?: string; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center gap-2 text-center", className)}>
      <BookButton href={href} />
      <RatingNote />
      <p className="text-sm text-muted-foreground on-dark:text-white/75">
        {copy.cta.orCall}{" "}
        <a
          href={telHref()}
          className="inline-flex min-h-12 items-center font-semibold text-foreground underline underline-offset-4 on-dark:text-white"
        >
          {formatPhone(business.phones.primary)}
        </a>
      </p>
    </div>
  );
}
