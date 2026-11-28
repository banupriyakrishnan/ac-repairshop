import { CircleCheck, Siren, Snowflake } from "lucide-react";

import { Container } from "@/components/shared/container";
import { CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { business, formatPhone, telHref } from "@/data/business";
import { copy } from "@/data/copy";
import { HeroPhoto } from "./hero-photo";
import { QuickEnquiryCard } from "./quick-enquiry-card";
import { TrustHint } from "./trust-hint";

/**
 * Hero — must pass the 5-second test on a 375px phone WITHOUT scrolling:
 *   what + for whom (H1) → proof (3 points + trust hint) → what next (Call / WhatsApp)
 *   → emergency line. Photo and form come after, below the fold on phones.
 *
 * The text column has no entrance animation on purpose: fading the H1 in
 * delays the Largest Contentful Paint.
 */
export function Hero() {
  const h = copy.hero;

  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      {/* Decorative background: soft blue glows + faint snowflakes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_15%_10%,oklch(0.55_0.2_260/0.55),transparent),radial-gradient(50%_50%_at_90%_80%,oklch(0.7_0.14_230/0.35),transparent)]"
      />
      <Snowflake aria-hidden="true" className="absolute -left-10 top-24 -z-10 size-64 text-white/[0.04]" />
      <Snowflake aria-hidden="true" className="absolute -right-16 -bottom-16 -z-10 size-96 text-white/[0.04]" />

      <Container className="grid items-start gap-10 py-7 sm:py-14 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:py-12">
        <div>
          {/* Badge is a nice-to-have: hidden on phones to keep the CTAs above the fold */}
          <p className="mb-5 hidden items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium text-sky-200 sm:inline-flex">
            <Snowflake className="size-4" />
            {h.badge}
          </p>

          <h1 className="text-[1.75rem] font-extrabold leading-[1.15] sm:text-5xl lg:text-[2.75rem] xl:text-5xl">
            <span className="block text-sky-200">{h.titleQuestion}</span>
            {h.titleStart}{" "}
            <span className="bg-gradient-to-r from-sky-300 to-cyan-200 bg-clip-text text-transparent">
              {h.titleHighlight}
            </span>
            , {h.titleEnd}
          </h1>

          <ul className="mt-4 grid gap-1.5 text-base text-white/90 sm:mt-6 sm:gap-2 sm:text-lg">
            {h.proof.map((p) => (
              <li key={p} className="flex items-start gap-2.5">
                <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sky-300 sm:mt-1" />
                {p}
              </li>
            ))}
          </ul>

          <TrustHint className="mt-4" />

          {/* Primary (Call, solid orange) + secondary (WhatsApp, outline) — side by side even at 375px */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-7 sm:flex sm:flex-wrap">
            <CallButton className="w-full px-3 sm:w-auto sm:px-6" />
            <WhatsAppButton tone="ghost-dark" message={h.whatsappMessage} className="w-full px-3 sm:w-auto sm:px-6" />
          </div>

          {/* Emergency number kept, but as a quiet text link so it doesn't split clicks with the main CTA */}
          <a
            href={telHref(business.phones.emergency)}
            aria-label={copy.emergency.callAria}
            className="mt-2 inline-flex min-h-12 items-center gap-2 text-sm text-white/75 hover:text-white"
          >
            <Siren aria-hidden="true" className="size-4 shrink-0 text-orange-300" />
            <span className="sm:hidden">{h.emergencyLabelShort}</span>
            <span className="hidden sm:inline">{h.emergencyLabel}</span>
            <span className="whitespace-nowrap font-bold text-white underline underline-offset-4">
              {formatPhone(business.phones.emergency)}
            </span>
          </a>

          <HeroPhoto className="mt-6" />
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000">
          <QuickEnquiryCard />
        </div>
      </Container>
    </section>
  );
}
