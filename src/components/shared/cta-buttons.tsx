import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { business, formatPhone, telHref, whatsappHref } from "@/data/business";
import { copy } from "@/data/copy";
import { cn } from "@/lib/utils";

type Size = "default" | "lg" | "xl";

/**
 * Reusable lead-generation buttons.
 * `asChild` lets the shadcn Button style a real <a>/<Link>, so the
 * buttons stay accessible links (right-click, long-press to copy number, etc.).
 *
 * Priority on every page: Call (orange, primary) → WhatsApp (green) → Book (blue).
 */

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
    <Button asChild variant="cta" size={size} className={className}>
      <a href={telHref()} aria-label={copy.common.callAria}>
        <Phone />
        {showNumber ? formatPhone(business.phones.primary) : copy.common.callNow}
      </a>
    </Button>
  );
}

export function WhatsAppButton({
  size = "xl",
  message,
  tone = "solid",
  className,
}: {
  size?: Size;
  message?: string;
  /** "ghost-dark" = secondary style on dark backgrounds, so it doesn't compete with the primary Call button. */
  tone?: "solid" | "ghost-dark";
  className?: string;
}) {
  const ghost = tone === "ghost-dark";
  return (
    <Button
      asChild
      variant={ghost ? "outline" : "whatsapp"}
      size={size}
      className={cn(
        ghost && "border-white/40 bg-white/5 font-semibold text-white hover:bg-white/15 hover:text-white",
        className,
      )}
    >
      <a href={whatsappHref(message ?? copy.whatsappText.general)} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon className={cn("size-5", ghost && "text-[#25D366]")} />
        {copy.common.whatsapp}
      </a>
    </Button>
  );
}

export function BookButton({
  size = "xl",
  label,
  service,
  area,
  className,
}: {
  size?: Size;
  label?: string;
  service?: string; // pre-select a service on the booking form
  area?: string; // pre-select an area on the booking form
  className?: string;
}) {
  const query = new URLSearchParams();
  if (service) query.set("service", service);
  if (area) query.set("area", area);
  const path = "/book-service";

  return (
    <Button asChild size={size} className={className}>
      <Link href={query.size ? `${path}?${query}` : path}>
        <CalendarCheck />
        {label ?? copy.common.bookService}
      </Link>
    </Button>
  );
}
