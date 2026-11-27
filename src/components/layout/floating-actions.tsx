import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";

import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { telHref, whatsappHref } from "@/data/business";
import { copy } from "@/data/copy";

/**
 * Lead-generation shortcuts that are always visible:
 *  - Phones/tablets: a sticky bottom bar with Call / WhatsApp / Book.
 *  - Desktop: a round floating WhatsApp button (bottom-right).
 * Most AC customers search on mobile and just want to call — so the
 * Call button is always one tap away.
 */
export function FloatingActions() {
  return (
    <>
      {/* Mobile bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-border bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(0,0,0,0.08)] lg:hidden">
        <a
          href={telHref()}
          className="flex flex-col items-center gap-0.5 bg-cta py-2.5 text-xs font-semibold text-cta-foreground"
        >
          <Phone className="size-5" />
          {copy.common.callNow}
        </a>
        <a
          href={whatsappHref(copy.whatsappText.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-0.5 bg-whatsapp py-2.5 text-xs font-semibold text-white"
        >
          <WhatsAppIcon className="size-5" />
          WhatsApp
        </a>
        <Link
          href="/book-service"
          className="flex flex-col items-center gap-0.5 bg-primary py-2.5 text-xs font-semibold text-primary-foreground"
        >
          <CalendarCheck className="size-5" />
          {copy.common.bookShort}
        </Link>
      </div>

      {/* Desktop floating WhatsApp */}
      <a
        href={whatsappHref(copy.whatsappText.general)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={copy.common.whatsappAria}
        className="fixed bottom-6 right-6 z-50 hidden size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg ring-4 ring-whatsapp/20 transition-transform hover:scale-105 lg:flex"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </>
  );
}
