import type { Metadata } from "next";

import { Container } from "@/components/shared/container";
import { BookButton, CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { CtaBand } from "@/components/shared/cta-band";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceCard } from "@/components/shared/service-card";
import { services, type ServiceCategory } from "@/data/services";
import { copy } from "@/data/copy";

export const metadata: Metadata = {
  title: copy.meta.servicesTitle,
  description: copy.meta.servicesDescription,
  alternates: { canonical: "/services" },
};

const categories: ServiceCategory[] = ["Servicing", "Repair", "Installation"];

export default async function ServicesPage() {
  return (
    <>
      <PageHeader
        title={copy.servicesPage.title}
        description={copy.servicesPage.description}
        crumbs={[{ label: copy.servicesPage.crumb }]}
      >
        <BookButton />
        <CallButton />
        <WhatsAppButton />
      </PageHeader>

      {categories.map((category, i) => (
        <section key={category} className={i % 2 === 1 ? "bg-muted/50 py-16 lg:py-20" : "py-16 lg:py-20"}>
          <Container>
            <SectionHeading
              align="left"
              title={copy.servicesPage.groups[category].title}
              description={copy.servicesPage.groups[category].text}
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services
                .filter((s) => s.category === category)
                .map((s) => (
                  <ServiceCard key={s.slug} service={s} />
                ))}
            </div>
          </Container>
        </section>
      ))}

      <CtaBand title={copy.servicesPage.ctaTitle} text={copy.servicesPage.ctaText} />
    </>
  );
}
