import { Suspense } from "react";

import { EnquiryPopup } from "@/components/forms/enquiry-popup";
import { FirstTouch } from "@/components/layout/first-touch";
import { OfferBanner } from "@/components/layout/offer-banner";
import { FloatingActions, FloatingActionsFallback, MobileBarSpacer } from "@/components/layout/floating-actions";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

/**
 * Layout for all public pages. The "(site)" folder name is a *route group*:
 * the brackets mean it does NOT appear in the URL. The admin dashboard will
 * live outside this group so it gets its own layout without the public header.
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {/* Remembers UTM / gclid / landing page for lead attribution */}
      <FirstTouch />
      {/* Real seasonal offer with an end date (renders nothing when none is running) */}
      <OfferBanner />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      {/* Spacer so the mobile bottom bar never hides the end of the footer */}
      <MobileBarSpacer />
      {/* Suspense: the bar reads the URL to tailor WhatsApp/Book links */}
      <Suspense fallback={<FloatingActionsFallback />}>
        <FloatingActions />
      </Suspense>
      {/* Suspense: the pop-up reads the URL (usePathname) */}
      <Suspense>
        <EnquiryPopup />
      </Suspense>
    </>
  );
}
