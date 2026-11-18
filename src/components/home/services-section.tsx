import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceCard } from "@/components/shared/service-card";
import { popularServices, services } from "@/data/services";

export function ServicesSection() {
  return (
    <section id="services" className="bg-muted/50 py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Our Services"
          title="Complete AC care, from installation to repair"
          description="Whatever the problem with your AC, our technicians can inspect it at your home or office and fix it."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popularServices.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="xl">
            <Link href="/services">
              View all {services.length} services
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
