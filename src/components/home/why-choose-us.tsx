import { BadgeIndianRupee, MapPin, MessageCircle, ShieldCheck, UserCog, Wrench } from "lucide-react";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { areas } from "@/data/areas";
import { business } from "@/data/business";

/**
 * Reasons are based on what the client's old site says.
 * TODO(confirm): years of experience / job counts — add only once the client
 * gives real numbers (the old site's numbers contradict each other).
 */
const reasons = [
  {
    icon: UserCog,
    title: "Trained technicians",
    text: "Experienced with both home and commercial AC units.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Price explained first",
    text: `₹${business.inspectionCharge} inspection visit. You hear the repair cost before any work begins.`,
  },
  {
    icon: MapPin,
    title: "Local & nearby",
    text: `Based in Chitlapakkam, serving ${areas.length} areas across South Chennai.`,
  },
  {
    icon: Wrench,
    title: "All-in-one service",
    text: "Installation, servicing, gas filling, PCB, compressor and more — one team.",
  },
  {
    icon: ShieldCheck,
    title: "Multi-brand service",
    text: `${business.brands.join(", ")} and other major AC brands.`,
  },
  {
    icon: MessageCircle,
    title: "Easy booking",
    text: "Call, WhatsApp or book online — whatever is easiest for you.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Why Choose Us"
          title={`Why customers call ${business.shortName}`}
          description="Simple, honest AC service from a local team."
        />
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                <Icon className="size-6" />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
