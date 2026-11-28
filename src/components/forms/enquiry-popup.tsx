"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { PhoneCall } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { RatingNote } from "@/components/shared/rating";
import { copy } from "@/data/copy";
import { hasSubmittedLead } from "@/lib/tracking";
import { LeadForm } from "./lead-form";

const ARM_AFTER_MS = 8_000; // exit-intent only counts after 8s on the page
const SEEN_KEY = "ssc-exit-popup-seen";
// Pages with their own form (or just after a lead) — never pop up there.
const NO_POPUP = ["/book-service", "/contact", "/thank-you"];
// Pages where a form is already on screen — the floating trigger would only cover it.
const NO_TRIGGER = ["/", ...NO_POPUP];
// Desktop with a real mouse only. Phones and tablets NEVER get the pop-up.
const DESKTOP = "(min-width: 1024px) and (pointer: fine)";

/** sessionStorage can throw (private mode, blocked storage) — never let it break the page. */
function seen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return true; // can't remember → better to never show it than to show it every page
  }
}
function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* ignore */
  }
}

type Mode = "exit" | "manual";

/**
 * Call-back pop-up, two ways in:
 *  - EXIT INTENT (desktop only): after 8s on a page, when the mouse leaves through the
 *    top of the window (towards the tabs / back button). Once per session, never after
 *    the visitor already sent a lead, never on form pages.
 *  - MANUAL: the floating "Get My Call Back" button (desktop, pages without a form).
 * Easy to close: ✕, Esc, click outside, or "No thanks".
 */
export function EnquiryPopup() {
  const [mode, setMode] = useState<Mode | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (NO_POPUP.includes(pathname) || seen() || hasSubmittedLead()) return;
    if (!window.matchMedia(DESKTOP).matches) return;

    function onMouseOut(e: MouseEvent) {
      // relatedTarget null + at/above the top edge = pointer left the page upwards
      if (e.relatedTarget === null && e.clientY <= 0 && !seen() && !hasSubmittedLead()) {
        markSeen();
        setMode("exit");
      }
    }
    const arm = setTimeout(() => document.addEventListener("mouseout", onMouseOut), ARM_AFTER_MS);
    return () => {
      clearTimeout(arm);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, [pathname]);

  const close = () => setMode(null);
  const isExit = mode === "exit";

  return (
    <>
      {!NO_TRIGGER.includes(pathname) && (
        <button
          type="button"
          onClick={() => setMode("manual")}
          className="fixed bottom-24 right-6 z-40 hidden min-h-12 items-center gap-2 rounded-full bg-cta px-5 text-sm font-semibold text-cta-foreground shadow-lg transition-transform hover:scale-105 lg:flex"
        >
          <PhoneCall className="size-4" />
          {copy.popup.trigger}
        </button>
      )}

      <Dialog open={mode !== null} onOpenChange={(open) => !open && close()}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">{isExit ? copy.exitIntent.title : copy.popup.title}</DialogTitle>
            <DialogDescription>{isExit ? copy.exitIntent.text : copy.popup.text}</DialogDescription>
          </DialogHeader>
          <RatingNote className="justify-start" />
          {mode && <LeadForm variant="quick" source={isExit ? "exit-intent" : "popup"} onComplete={close} />}
          {isExit && (
            <Button variant="ghost" className="min-h-12 text-muted-foreground" onClick={close}>
              {copy.exitIntent.close}
            </Button>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
