import { BadgeIndianRupee, CircleCheck, MapPin, Search } from "lucide-react";

import { LeadForm } from "@/components/forms/lead-form";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { TrustBar } from "@/components/home/trust-bar";
import { TrustHint } from "@/components/home/trust-hint";
import { Container } from "@/components/shared/container";
import { BookButton, CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { EmergencyLink } from "@/components/shared/emergency-line";
import { FaqList } from "@/components/shared/faq-list";
import { FormProof } from "@/components/shared/form-proof";
import { RatingNote } from "@/components/shared/rating";
import { lpAcRepairTest, type AbVariant } from "@/data/ab-tests";
import { AbExposure } from "./ab-exposure";
import { copy } from "@/data/copy";
import { answered, homeFaqs } from "@/data/faqs";

const SOURCE = "lp-ac-repair" as const;

/** The 3 benefits that matter most to an ad visitor (same wording as the homepage). */
const benefits = [
  { icon: BadgeIndianRupee, ...copy.why.reasons[1] }, // exact cost first
  { icon: Search, ...copy.why.reasons[0] }, // real fault, not a guess
  { icon: MapPin, ...copy.why.reasons[2] }, // local team
];

/**
 * Google Ads landing page. Rendered at /lp/ac-repair-a and /lp/ac-repair-b;
 * the ONLY difference between them is the H1 (`variant`). 8 blocks:
 *   1 header (layout) · 2 ad-matched H1 + offer · 3 form/CTA above the fold · 4 three benefits
 *   5 proof · 6 three steps · 7 top-5 FAQ · 8 final CTA + form
 * Every lead: source = "lp-ac-repair", variant = "a" | "b".
 */
export function AcRepairLanding({ variant }: { variant: AbVariant }) {
  const h = lpAcRepairTest.headlines[variant];
  const t = copy.lp;

  return (
    <>
      <AbExposure experiment={lpAcRepairTest.id} variant={variant} />
      {/* 2 + 3: headline, offer, CTAs — and on desktop the form beside them */}
      <section className="on-dark relative isolate overflow-hidden bg-navy text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_15%_10%,oklch(0.55_0.2_260/0.55),transparent),radial-gradient(50%_50%_at_90%_80%,oklch(0.7_0.14_230/0.35),transparent)]"
        />
        <Container className="grid items-start gap-10 py-7 sm:py-12 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <div>
            <p className="text-sm font-medium text-sky-200">{t.eyebrow}</p>
            <h1 className="mt-3 text-[1.75rem] font-extrabold leading-[1.15] sm:text-5xl lg:text-[2.75rem] xl:text-5xl">
              {h.question && <span className="block text-sky-200">{h.question}</span>}
              {h.text}
            </h1>

            <ul className="mt-4 grid gap-1.5 text-base text-white/90 sm:mt-6 sm:gap-2 sm:text-lg">
              {copy.hero.proof.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sky-300 sm:mt-1" />
                  {p}
                </li>
              ))}
            </ul>

            <TrustHint className="mt-4" />

            <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-7 sm:flex sm:flex-wrap">
              <BookButton href="#lp-form" className="col-span-2 w-full sm:w-auto" />
              <CallButton className="w-full px-3 sm:w-auto sm:px-6" />
              <WhatsAppButton message={copy.hero.whatsappMessage} className="w-full px-3 sm:w-auto sm:px-6" />
            </div>
            <EmergencyLink className="mt-2" />
          </div>

          <div id="lp-form" className="on-light scroll-mt-20 rounded-3xl bg-white p-6 text-foreground shadow-2xl shadow-black/20 ring-1 ring-black/5 sm:p-8">
            <h2 className="text-2xl font-bold">{t.formTitle}</h2>
            <p className="mb-6 mt-1 text-sm text-muted-foreground">{t.formText}</p>
            <LeadForm variant="quick" source={SOURCE} idPrefix="lp-top" abVariant={variant} />
            <FormProof className="mt-6 border-t border-border pt-6" />
          </div>
        </Container>
      </section>

      {/* 4: three benefits */}
      <section className="py-14 lg:py-20">
        <Container>
          <h2 className="text-center text-3xl font-bold">{t.benefitsTitle}</h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {benefits.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 5: proof (figures + real reviews; each hides itself until real data exists) */}
      <TrustBar />
      <TestimonialsSection />

      {/* 6: three steps */}
      <section className="bg-secondary/60 py-14 lg:py-20">
        <Container>
          <h2 className="text-center text-3xl font-bold">{t.stepsTitle}</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {t.steps.map((s, i) => (
              <li key={s.title} className="text-center">
                <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mx-auto mt-1.5 max-w-xs text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 7: top 5 FAQ (confirmed answers only) */}
      <section className="py-14 lg:py-20">
        <Container className="max-w-3xl">
          <h2 className="text-center text-3xl font-bold">{t.faqTitle}</h2>
          <div className="mt-8 rounded-2xl border border-border bg-white px-6 shadow-sm">
            <FaqList faqs={answered(homeFaqs).slice(0, 5)} />
          </div>
        </Container>
      </section>

      {/* 8: final CTA + form */}
      <section className="pb-16">
        <Container>
          <div className="on-dark grid gap-8 rounded-3xl bg-gradient-to-br from-navy to-blue-900 p-6 text-white shadow-xl sm:p-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl">{t.finalTitle}</h2>
              <p className="mt-3 text-lg text-white/85">{t.finalText}</p>
              <div className="mt-6 grid max-w-md grid-cols-2 gap-3">
                <CallButton className="w-full px-3" />
                <WhatsAppButton message={copy.hero.whatsappMessage} className="w-full px-3" />
              </div>
              <RatingNote className="mt-4 justify-start" />
            </div>
            <div className="on-light rounded-2xl bg-white p-6 text-foreground">
              <LeadForm variant="quick" source={SOURCE} idPrefix="lp-bottom" abVariant={variant} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
