import { CalendarCheck, ClipboardCheck, PhoneCall, Wrench } from "lucide-react";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { copy } from "@/data/copy";

const icons = [PhoneCall, CalendarCheck, ClipboardCheck, Wrench];

export function HowItWorks() {
  return (
    <section className="bg-secondary/60 py-20 lg:py-24">
      <Container>
        <SectionHeading eyebrow={copy.how.eyebrow} title={copy.how.title} />
        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          {/* connecting line on desktop */}
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-0.5 bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20 md:block"
          />
          {copy.how.steps.map(({ title, text }, i) => {
            const Icon = icons[i];
            return (
              <li key={title} className="relative text-center">
                <span className="relative mx-auto flex size-16 items-center justify-center rounded-full bg-white text-primary shadow-lg ring-4 ring-secondary">
                  <Icon className="size-7" />
                  <span className="absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-muted-foreground">{text}</p>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
