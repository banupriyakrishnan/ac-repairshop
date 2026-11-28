import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { BookButton } from "@/components/shared/cta-buttons";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceCard } from "@/components/shared/service-card";
import { popularServices, services } from "@/data/services";
import { copy } from "@/data/copy";

export function ServicesSection() {
  return (
    <section id="services" className="bg-muted/50 py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={copy.servicesSection.eyebrow}
          title={copy.servicesSection.title}
          description={copy.servicesSection.description}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popularServices.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
        {/* Visitor has just found their problem in the grid — offer booking right here */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <BookButton href="#book" />
          <Button asChild variant="outline" size="xl">
            <Link href="/services">
              {copy.servicesSection.viewAll(services.length)}
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
