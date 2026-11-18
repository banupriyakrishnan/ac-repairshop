import { CircleCheck, Phone, Snowflake } from "lucide-react";

import { Container } from "@/components/shared/container";
import { CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { business, formatPhone, telHref } from "@/data/business";
import { QuickEnquiryCard } from "./quick-enquiry-card";

const highlights = [
  `₹${business.inspectionCharge} inspection visit`,
  "Doorstep service at home or office",
  "All major AC brands",
  "Repair, service & installation",
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      {/* Decorative background: soft blue glows + faint snowflakes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_15%_10%,oklch(0.55_0.2_260/0.55),transparent),radial-gradient(50%_50%_at_90%_80%,oklch(0.7_0.14_230/0.35),transparent)]"
      />
      <Snowflake aria-hidden="true" className="absolute -left-10 top-24 -z-10 size-64 text-white/[0.04]" />
      <Snowflake aria-hidden="true" className="absolute -right-16 -bottom-16 -z-10 size-96 text-white/[0.04]" />

      <Container className="grid items-center gap-12 py-14 lg:grid-cols-[1.15fr_1fr] lg:py-24">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium text-sky-200">
            <Snowflake className="size-4" />
            Local AC service in South Chennai
          </p>

          <h1 className="text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
            AC Repair & Service in{" "}
            <span className="bg-gradient-to-r from-sky-300 to-cyan-200 bg-clip-text text-transparent">
              Chromepet, Chitlapakkam
            </span>{" "}
            & Nearby
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            Not cooling? Water leaking? Need a new AC installed? Our technicians
            come to your doorstep, find the problem and fix it — with the cost
            explained before any work begins.
          </p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2.5 text-white/90">
                <CircleCheck className="size-5 shrink-0 text-sky-300" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <CallButton />
            <WhatsAppButton />
          </div>

          <a
            href={telHref()}
            className="mt-6 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white"
          >
            <Phone className="size-4" />
            Call us: <span className="font-semibold text-white">{formatPhone(business.phones.primary)}</span>
            <span className="text-white/50">· {business.hours.detail}</span>
          </a>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000">
          <QuickEnquiryCard />
        </div>
      </Container>
    </section>
  );
}
