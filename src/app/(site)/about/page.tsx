import type { Metadata } from "next";
import { CircleCheck, MapPin } from "lucide-react";

import { HowItWorks } from "@/components/home/how-it-works";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { Container } from "@/components/shared/container";
import { CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { CtaBand } from "@/components/shared/cta-band";
import { PageHeader } from "@/components/shared/page-header";
import { areas } from "@/data/areas";
import { business, fullAddress } from "@/data/business";

export const metadata: Metadata = {
  title: "About Us",
  description: `${business.name} is a local AC repair and service company based in Chitlapakkam, Chennai, serving homes and businesses across South Chennai.`,
  alternates: { canonical: "/about" },
};

const whatWeDo = [
  "AC installation and shifting",
  "General service and chemical cleaning",
  "Gas filling and leak repair",
  "PCB, sensor and compressor repairs",
  "Stabilizer fitting and repair",
  "Maintenance for homes, shops and offices",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title={`About ${business.name}`}
        description="Your local AC service team in Chitlapakkam, Chennai."
        crumbs={[{ label: "About Us" }]}
      />

      <Container className="grid items-start gap-12 py-16 lg:grid-cols-2 lg:py-20">
        <div className="space-y-5 text-lg leading-relaxed text-foreground/85">
          <h2 className="text-3xl font-bold text-foreground">Who we are</h2>
          {/* TODO(confirm): add year founded / owner name / experience once the client provides them */}
          <p>
            {business.name} is an AC repair and service company based in Chitlapakkam, Chennai. We
            provide doorstep AC installation, servicing and repair for both homes and businesses.
          </p>
          <p>
            Our technicians handle everything from routine servicing and gas filling to PCB and
            compressor repairs — for {business.brands.join(", ")} and other major brands.
          </p>
          <p>
            We keep things simple: a ₹{business.inspectionCharge} inspection visit, a clear
            explanation of the problem, and the cost shared with you before any work starts.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <CallButton />
            <WhatsAppButton />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-xl font-bold">What we do</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {whatWeDo.map((w) => (
                <li key={w} className="flex gap-2.5">
                  <CircleCheck className="mt-0.5 size-5 shrink-0 text-primary" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-secondary p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-xl font-bold">
              <MapPin className="size-5 text-primary" /> Where we work
            </h3>
            <p className="mt-3 text-secondary-foreground">
              From our base at {fullAddress}, we serve {areas.map((a) => a.name).join(", ")}.
            </p>
          </div>
        </div>
      </Container>

      <WhyChooseUs />
      <HowItWorks />
      <CtaBand />
    </>
  );
}
