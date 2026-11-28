"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Phone } from "lucide-react";

import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { telHref, whatsappHref } from "@/data/business";
import { areas } from "@/data/areas";
import { services } from "@/data/services";
import { copy } from "@/data/copy";

/**
 * Lead shortcuts that are always visible.
 *  - Phones (< md / 768px): sticky bottom bar  Call | WhatsApp | Book ₹99 Visit.
 *    Every cell is 56px tall (≥ 48px tap target). Only "Book" is orange (one-accent rule).
 *    The page reserves the same height at the bottom (see <MobileBarSpacer />).
 *  - Tablet/desktop: a round floating WhatsApp button (bottom-right).
 *
 * Client component only so it can read the URL and tailor the links:
 *   /service-areas/chromepet → "Hi, I need AC service at Chromepet…", Book pre-selects Chromepet
 *   /services/ac-gas-filling → "Hi, I need AC Gas Filling. My area is: ", Book pre-selects it
 *   /                        → Book scrolls to the hero form (#book)
 */
function useContextLinks() {
  const pathname = usePathname();
  const [, section, slug] = pathname.split("/");

  const area = section === "service-areas" ? areas.find((a) => a.slug === slug) : undefined;
  const service = section === "services" ? services.find((s) => s.slug === slug) : undefined;

  const message = area
    ? copy.whatsappText.area(area.name)
    : service
      ? copy.whatsappText.serviceAskArea(service.title)
      : copy.whatsappText.askArea;

  const bookHref =
    pathname === "/"
      ? "#book"
      : area
        ? `/book-service?area=${area.slug}`
        : service
          ? `/book-service?service=${service.slug}`
          : "/book-service";

  return { whatsapp: whatsappHref(message), bookHref };
}

const cell = "flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-semibold";

/** Page-aware bar (reads the URL). Render inside <Suspense fallback={<FloatingActionsFallback />}>. */
export function FloatingActions() {
  return <FloatingActionsView {...useContextLinks()} />;
}

/** Same bar with generic links: in the static HTML, so it's tappable before JavaScript loads. */
export function FloatingActionsFallback() {
  return <FloatingActionsView whatsapp={whatsappHref(copy.whatsappText.askArea)} bookHref="/book-service" />;
}

export function FloatingActionsView({ whatsapp, bookHref }: { whatsapp: string; bookHref: string }) {
  return (
    <>
      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-border bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(0,0,0,0.08)] md:hidden"
      >
        <a href={telHref()} aria-label={copy.common.callAria} className={`${cell} text-foreground active:bg-muted`}>
          <Phone className="size-5 text-primary" />
          {copy.common.callNow}
        </a>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.common.whatsappAria}
          className={`${cell} border-x border-border text-foreground active:bg-muted`}
        >
          <WhatsAppIcon className="size-5 text-[#25D366]" />
          WhatsApp
        </a>
        <Link href={bookHref} className={`${cell} bg-cta text-cta-foreground active:bg-cta/90`}>
          <CalendarCheck className="size-5" />
          {copy.cta.primaryShort}
        </Link>
      </nav>

      {/* Tablet/desktop floating WhatsApp (calm: white with WhatsApp's own green logo) */}
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={copy.common.whatsappAria}
        className="fixed bottom-6 right-6 z-50 hidden size-14 items-center justify-center rounded-full bg-white text-[#25D366] shadow-lg ring-1 ring-black/10 transition-transform hover:scale-105 md:flex"
      >
        <WhatsAppIcon className="size-8" />
      </a>
    </>
  );
}

/**
 * Bottom padding that matches the sticky bar (56px + 1px border + iPhone home-indicator
 * area), so the bar never covers the end of the page. Phones only.
 */
export function MobileBarSpacer() {
  return <div className="h-[calc(3.5rem+1px+env(safe-area-inset-bottom))] bg-navy md:hidden" aria-hidden="true" />;
}
