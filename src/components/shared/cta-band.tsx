import { Container } from "@/components/shared/container";
import { BookButton, CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { EmergencyLink } from "@/components/shared/emergency-line";
import { RatingNote } from "@/components/shared/rating";
import { copy } from "@/data/copy";

/**
 * Big call-to-action band, placed where a visitor has just decided.
 * Primary (orange Book) first, then calm Call / WhatsApp.
 * `bookHref="#book"` on the homepage scrolls to the hero form instead of leaving the page.
 */
export function CtaBand({ title, text, bookHref }: { title?: string; text?: string; bookHref?: string }) {
  return (
    <section className="py-16">
      <Container>
        <div className="on-dark relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy to-blue-900 px-6 py-12 text-center text-white shadow-xl sm:px-12">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(40%_60%_at_80%_0%,rgba(255,255,255,0.12),transparent)]"
          />
          <h2 className="relative text-3xl font-bold sm:text-4xl">{title ?? copy.ctaBand.title}</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-white/85">{text ?? copy.ctaBand.text}</p>
          <div className="relative mx-auto mt-8 grid max-w-md grid-cols-2 gap-3 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center">
            <BookButton href={bookHref} className="col-span-2 w-full sm:w-auto" />
            <CallButton className="w-full px-3 sm:w-auto sm:px-6" />
            <WhatsAppButton className="w-full px-3 sm:w-auto sm:px-6" />
          </div>
          <RatingNote className="relative mt-4 flex w-full" />
          <EmergencyLink className="relative mt-2" />
        </div>
      </Container>
    </section>
  );
}
