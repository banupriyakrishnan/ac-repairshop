import Link from "next/link";
import { MapPin, Phone } from "lucide-react";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { telHref } from "@/data/business";
import { areas } from "@/data/areas";
import { copy } from "@/data/copy";

/** Area links are also important for local SEO: each links to its own page. */
export function AreasSection() {
  return (
    <section className="py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={copy.areasSection.eyebrow}
          title={copy.areasSection.title}
          description={copy.areasSection.description}
        />
        <ul className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
          {areas.map((a) => (
            <li key={a.slug}>
              <Link
                href={`/service-areas/${a.slug}`}
                className="flex items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 font-medium shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary hover:shadow-md"
              >
                <MapPin className="size-4 text-primary" />
                {copy.areasSection.chip(a.name)}
              </Link>
            </li>
          ))}
        </ul>
        {/* Catch visitors just outside the list before they leave */}
        <p className="mt-8 text-center text-muted-foreground">
          {copy.areasSection.notListed}{" "}
          <a href={telHref()} className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
            <Phone className="size-4" />
            {copy.areasSection.notListedCta}
          </a>
        </p>
      </Container>
    </section>
  );
}
