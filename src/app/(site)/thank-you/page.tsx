import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CircleCheck } from "lucide-react";

import { BookingRef, BookingWhatsAppButton } from "@/components/forms/booking-ref";
import { Container } from "@/components/shared/container";
import { CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { EmergencyLink } from "@/components/shared/emergency-line";
import { business } from "@/data/business";
import { copy } from "@/data/copy";

/**
 * Shown after every successful lead (/thank-you?ref=SSC-…).
 *  - noindex: it must never appear in Google, and only real leads should land here,
 *    which makes this URL the conversion to count in GA4 / Google Ads (Phase 6).
 *  - The page itself is static; only the booking ID is read from the URL (in <Suspense>).
 */
export const metadata: Metadata = {
  title: copy.thankYou.metaTitle,
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  const t = copy.thankYou;

  return (
    <Container className="max-w-2xl py-14 text-center sm:py-20">
      <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-green-100 text-green-600">
        <CircleCheck aria-hidden="true" className="size-9" />
      </span>
      <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl">{t.title}</h1>
      <p className="mt-4 text-lg font-semibold text-foreground">{t.expectation(business.callbackMinutes)}</p>
      <p className="mt-1 text-muted-foreground">{t.hoursNote}</p>

      <Suspense>
        <BookingRef />
      </Suspense>

      <div className="mt-10 rounded-2xl border border-border bg-white p-6 text-left shadow-sm">
        <h2 className="text-lg font-bold">{t.nextTitle}</h2>
        <ol className="mt-4 grid gap-3">
          {t.next.map((step, i) => (
            <li key={step} className="flex gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {i + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-10 text-muted-foreground">{t.urgent}</p>
      <div className="mx-auto mt-4 grid max-w-md grid-cols-2 gap-3">
        <CallButton className="w-full px-3" />
        <Suspense fallback={<WhatsAppButton className="w-full px-3" />}>
          <BookingWhatsAppButton className="w-full px-3" />
        </Suspense>
      </div>
      <EmergencyLink className="mt-3" />

      <p className="mt-8">
        <Link href="/" className="inline-flex min-h-12 items-center text-primary underline underline-offset-4">
          {t.home}
        </Link>
      </p>
    </Container>
  );
}
