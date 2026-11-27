import { BadgeIndianRupee, MapPin, MessageCircle, ShieldCheck, UserCog, Wrench } from "lucide-react";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { copy } from "@/data/copy";

/**
 * Reasons are based on what the client's old site says (text in the dictionaries).
 * TODO(confirm): years of experience / job counts — add only once the client
 * gives real numbers (the old site's numbers contradict each other).
 */
const icons = [UserCog, BadgeIndianRupee, MapPin, Wrench, ShieldCheck, MessageCircle];

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-24">
      <Container>
        <SectionHeading eyebrow={copy.why.eyebrow} title={copy.why.title} description={copy.why.description} />
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {copy.why.reasons.map(({ title, text }, i) => {
            const Icon = icons[i];
            return (
              <div key={title} className="flex gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                  <Icon className="size-6" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
