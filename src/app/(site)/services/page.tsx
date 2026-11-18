import type { Metadata } from "next";

import { Container } from "@/components/shared/container";
import { CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { CtaBand } from "@/components/shared/cta-band";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceCard } from "@/components/shared/service-card";
import { business } from "@/data/business";
import { services, type ServiceCategory } from "@/data/services";

export const metadata: Metadata = {
  title: "AC Services – Repair, Gas Filling, Installation",
  description: `All AC services by ${business.name}: installation, general service, gas filling, chemical cleaning, PCB, compressor, water leakage and more in Chromepet, Pallavaram & Tambaram.`,
  alternates: { canonical: "/services" },
};

const groups: { category: ServiceCategory; title: string; text: string }[] = [
  { category: "Servicing", title: "AC Servicing & Cleaning", text: "Keep your AC cooling well and running efficiently." },
  { category: "Repair", title: "AC Repairs", text: "Diagnosis and repair of common and complex AC problems." },
  { category: "Installation", title: "Installation & Fitting", text: "New AC installation, shifting and stabilizer fitting." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our AC Services"
        description={`From routine servicing to compressor replacement — all at your doorstep. Inspection visit ₹${business.inspectionCharge}.`}
        crumbs={[{ label: "Services" }]}
      >
        <CallButton />
        <WhatsAppButton />
      </PageHeader>

      {groups.map((g, i) => (
        <section key={g.category} className={i % 2 === 1 ? "bg-muted/50 py-16 lg:py-20" : "py-16 lg:py-20"}>
          <Container>
            <SectionHeading align="left" title={g.title} description={g.text} />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services
                .filter((s) => s.category === g.category)
                .map((s) => (
                  <ServiceCard key={s.slug} service={s} />
                ))}
            </div>
          </Container>
        </section>
      ))}

      <CtaBand title="Not sure which service you need?" text="Describe the problem on a call or WhatsApp — we'll guide you." />
    </>
  );
}
