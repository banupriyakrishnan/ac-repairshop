"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { PhoneCall } from "lucide-react";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { copy } from "@/data/copy";
import { LeadForm } from "./lead-form";

const AUTO_OPEN_DELAY_MS = 30_000; // 30 seconds
const SEEN_KEY = "ssc-enquiry-popup-seen";
// Pages that already have a full form — no popup there.
const NO_AUTO_POPUP = ["/book-service", "/contact"];
// Pages where a form is already on screen — the floating trigger would only cover it.
const NO_TRIGGER = ["/", "/book-service", "/contact"];

/** sessionStorage can throw (private mode, blocked storage) — never let it break the page. */
function safeGet(key: string) {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return "1";
  }
}
function safeSet(key: string) {
  try {
    sessionStorage.setItem(key, "1");
  } catch {
    /* ignore */
  }
}

/**
 * Quick enquiry popup:
 *  - opens automatically ONCE per browser session after 30s (not on form pages)
 *  - can be opened any time from the "Request a Call Back" button (desktop)
 */
export function EnquiryPopup() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (NO_AUTO_POPUP.includes(pathname) || safeGet(SEEN_KEY)) return;
    const timer = setTimeout(() => {
      safeSet(SEEN_KEY);
      setOpen(true);
    }, AUTO_OPEN_DELAY_MS);
    return () => clearTimeout(timer); // cleanup if the visitor navigates away first
  }, [pathname]);

  function handleOpenChange(next: boolean) {
    if (next) safeSet(SEEN_KEY);
    setOpen(next);
  }

  return (
    <>
      {/* Desktop trigger (mobile users have the bottom bar instead) */}
      {!NO_TRIGGER.includes(pathname) && (
        <button
          type="button"
          onClick={() => handleOpenChange(true)}
          className="fixed bottom-24 right-6 z-40 hidden items-center gap-2 rounded-full bg-cta px-5 py-3 text-sm font-semibold text-cta-foreground shadow-lg transition-transform hover:scale-105 lg:flex"
        >
          <PhoneCall className="size-4" />
          {copy.popup.trigger}
        </button>
      )}

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">{copy.popup.title}</DialogTitle>
            <DialogDescription>{copy.popup.text}</DialogDescription>
          </DialogHeader>
          <LeadForm variant="quick" source="popup" />
        </DialogContent>
      </Dialog>
    </>
  );
}
