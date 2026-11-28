import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";

import { HowItWorks } from "@/components/home/how-it-works";
import { Container } from "@/components/shared/container";
import { BookButton, CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { CtaBand } from "@/components/shared/cta-band";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceCard } from "@/components/shared/service-card";
import { areas, getArea } from "@/data/areas";
import { services } from "@/data/services";
import { copy } from "@/data/copy";

/** One file → 10 local landing pages per language (e.g. /service-areas/chromepet, /ta/service-areas/chromepet). */
export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

/** Same reasoning as /services/[slug]/page.tsx: pre-built pages, real 404s. */
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/service-areas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return {};
  return {
    title: copy.meta.areaTitle(area.name),
    description: copy.meta.areaDescription(area.name, area.nearby.join(", ")),
    alternates: { canonical: `/service-areas/${area.slug}` },
  };
}

export default async function AreaPage({ params }: PageProps<"/service-areas/[slug]">) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const otherAreas = areas.filter((a) => a.slug !== slug);

  return (
    <>
      <PageHeader
        title={copy.areaPage.title(area.name)}
        description={area.intro}
        crumbs={[{ label: copy.areasPage.crumb, href: "/service-areas" }, { label: area.name }]}
      >
        <BookButton area={area.slug} />
        <CallButton />
        <WhatsAppButton message={copy.whatsappText.area(area.name)} />
      </PageHeader>

      <section className="border-b border-border bg-white">
        <Container className="flex flex-wrap items-center gap-x-6 gap-y-2 py-5 text-sm">
          <span className="font-semibold">{copy.areaPage.alsoNear(area.name)}</span>
          {area.nearby.map((n) => (
            <span key={n} className="flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="size-4 text-primary" />
              {n}
            </span>
          ))}
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow={copy.areaPage.eyebrow(area.name)}
            title={copy.areaPage.sectionTitle(area.name)}
            description={copy.areaPage.sectionText}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <BookButton label={copy.areaPage.bookLabel(area.name)} area={area.slug} />
          </div>
        </Container>
      </section>

      <HowItWorks />

      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-bold">{copy.areaPage.otherAreas}</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {otherAreas.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/service-areas/${a.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium hover:border-primary hover:text-primary"
                >
                  <MapPin className="size-3.5 text-primary" />
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand title={copy.areaPage.ctaTitle(area.name)} />
    </>
  );
}
