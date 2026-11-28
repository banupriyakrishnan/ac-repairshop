import type { Metadata } from "next";
import { CircleCheck, MapPin } from "lucide-react";

import { HowItWorks } from "@/components/home/how-it-works";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { Container } from "@/components/shared/container";
import { BookButton, CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { CtaBand } from "@/components/shared/cta-band";
import { PageHeader } from "@/components/shared/page-header";
import { business, fullAddress } from "@/data/business";
import { areas } from "@/data/areas";
import { copy } from "@/data/copy";

export const metadata: Metadata = {
  title: copy.meta.aboutTitle,
  description: copy.meta.aboutDescription,
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  return (
    <>
      <PageHeader title={copy.about.title} description={copy.about.description} crumbs={[{ label: copy.about.crumb }]} />

      <Container className="grid items-start gap-12 py-16 lg:grid-cols-2 lg:py-20">
        <div className="space-y-5 text-lg leading-relaxed text-foreground/85">
          <h2 className="text-3xl font-bold text-foreground">{copy.about.whoTitle}</h2>
          {/* TODO(confirm): add year founded / owner name / experience once the client provides them */}
          <p>{copy.about.p1}</p>
          <p>{copy.about.p2(business.brands.join(", "))}</p>
          <p>{copy.about.p3}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <BookButton />
            <CallButton />
            <WhatsAppButton />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-xl font-bold">{copy.about.whatWeDoTitle}</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {copy.about.whatWeDo.map((w) => (
                <li key={w} className="flex gap-2.5">
                  <CircleCheck className="mt-0.5 size-5 shrink-0 text-primary" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-secondary p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-xl font-bold">
              <MapPin className="size-5 text-primary" /> {copy.about.whereTitle}
            </h3>
            <p className="mt-3 text-secondary-foreground">
              {copy.about.where(fullAddress, areas.map((a) => a.name).join(", "))}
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
