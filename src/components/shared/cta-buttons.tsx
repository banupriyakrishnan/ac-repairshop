import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { business, formatPhone, telHref, whatsappHref } from "@/data/business";

type Size = "default" | "lg" | "xl";

/**
 * Reusable lead-generation buttons.
 * `asChild` lets the shadcn Button style a real <a>/<Link>, so the
 * buttons stay accessible links (right-click, long-press to copy number, etc.).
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
      <a href={telHref()} aria-label={`Call ${business.name}`}>
        <Phone />
        {showNumber ? formatPhone(business.phones.primary) : "Call Now"}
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
    <Button asChild variant="whatsapp" size={size} className={className}>
      <a href={whatsappHref(message)} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon className="size-5" />
        WhatsApp
      </a>
    </Button>
  );
}

export function BookButton({
  size = "xl",
  label = "Book a Service",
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
  const href = query.size ? `/book-service?${query}` : "/book-service";

  return (
    <Button asChild size={size} className={className}>
      <Link href={href}>
        <CalendarCheck />
        {label}
      </Link>
    </Button>
  );
}
