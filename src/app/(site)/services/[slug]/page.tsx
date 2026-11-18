import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleAlert, CircleCheck, MapPin } from "lucide-react";

import { Container } from "@/components/shared/container";
import { BookButton, CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { CtaBand } from "@/components/shared/cta-band";
import { FaqList } from "@/components/shared/faq-list";
import { PageHeader } from "@/components/shared/page-header";
import { ServiceCard } from "@/components/shared/service-card";
import { areas } from "@/data/areas";
import { business, formatPhone, telHref } from "@/data/business";
import { serviceDetails } from "@/data/service-details";
import { getService, services } from "@/data/services";

/**
 * ONE file generates all 16 service pages.
 * generateStaticParams tells Next.js every slug at build time, so each page is
 * pre-built as static HTML (fast + great for SEO).
 */
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

/**
 * Every real slug is pre-built above, so direct visits get full static HTML.
 * `instant = false` lets client-side navigation between two service pages wait
 * for that (tiny, static) page instead of showing a loading skeleton — and keeps
 * a real 404 status for unknown slugs. (See docs: route-segment-config/instant)
 */
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: `${service.title} in Chromepet, Pallavaram & Tambaram`,
    description: `${service.title} at your doorstep in Chromepet, Chitlapakkam, Pallavaram, Tambaram & nearby. ${service.short} Inspection ₹${business.inspectionCharge}. Call ${business.phones.primary}.`,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  const detail = serviceDetails[slug];
  // Unknown slug (e.g. /services/abc) -> show the 404 page
  if (!service || !detail) notFound();

  const Icon = service.icon;
  const related = services.filter((s) => s.slug !== slug && s.category === service.category).slice(0, 3);

  return (
    <>
      <PageHeader
        title={service.title}
        description={detail.intro}
        crumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
      >
        <CallButton />
        <BookButton service={service.slug} />
      </PageHeader>

      <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_360px] lg:py-20">
        {/* Main content */}
        <div className="space-y-14">
          <section>
            <h2 className="flex items-center gap-3 text-2xl font-bold sm:text-3xl">
              <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
                <CircleAlert className="size-6" />
              </span>
              When do you need {service.title.toLowerCase()}?
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {detail.signs.map((s) => (
                <li key={s} className="flex gap-3 rounded-xl border border-border bg-white p-4">
                  <CircleAlert className="mt-0.5 size-5 shrink-0 text-cta" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="flex items-center gap-3 text-2xl font-bold sm:text-3xl">
              <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon className="size-6" />
              </span>
              What we do
            </h2>
            <ul className="mt-6 space-y-3">
              {detail.includes.map((s) => (
                <li key={s} className="flex gap-3">
                  <CircleCheck className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span className="text-lg">{s}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-xl bg-secondary p-4 text-secondary-foreground">
              <strong>Inspection visit: ₹{business.inspectionCharge}.</strong> The technician checks your AC and explains
              the repair cost before starting any work.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold sm:text-3xl">Frequently asked questions</h2>
            <div className="mt-4 rounded-2xl border border-border bg-white px-6">
              <FaqList faqs={detail.faqs} />
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold sm:text-3xl">{service.title} near you</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {areas.map((a) => (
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
          </section>
        </div>

        {/* Sticky sidebar booking card (desktop) */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-lg">
            <h2 className="text-xl font-bold">Book {service.title}</h2>
            <p className="mt-2 text-muted-foreground">Call or WhatsApp us — we&apos;ll confirm a visit time that suits you.</p>
            <a href={telHref()} className="mt-5 block text-2xl font-extrabold text-primary">
              {formatPhone(business.phones.primary)}
            </a>
            <p className="text-sm text-muted-foreground">{business.hours.detail}</p>
            <div className="mt-6 grid gap-3">
              <CallButton className="w-full" />
              <WhatsAppButton className="w-full" message={`Hi, I need ${service.title}. Please call me back.`} />
              <BookButton className="w-full" service={service.slug} />
            </div>
          </div>
        </aside>
      </Container>

      {related.length > 0 && (
        <section className="bg-muted/50 py-16">
          <Container>
            <h2 className="text-2xl font-bold sm:text-3xl">Related services</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CtaBand />
    </>
  );
}
