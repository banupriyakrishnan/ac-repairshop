import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleAlert, CircleCheck, IndianRupee, MapPin } from "lucide-react";

import { Container } from "@/components/shared/container";
import { BookButton, CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { CtaBand } from "@/components/shared/cta-band";
import { EmergencyLine } from "@/components/shared/emergency-line";
import { FaqJsonLd, FaqList } from "@/components/shared/faq-list";
import { PageHeader } from "@/components/shared/page-header";
import { ServiceCard } from "@/components/shared/service-card";
import { business, formatPhone, telHref } from "@/data/business";
import { areas } from "@/data/areas";
import { serviceDetails } from "@/data/service-details";
import { formatPrice, getPricing, inspectionLine } from "@/data/pricing";
import { getService, services } from "@/data/services";
import { copy } from "@/data/copy";

/**
 * ONE file generates all 16 service pages (× 2 languages).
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
    title: copy.meta.serviceTitle(service.title),
    description: copy.meta.serviceDescription(service.title, service.short),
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
  const related = services
    .filter((s) => s.slug !== slug && s.category === service.category)
    .slice(0, 3);
  const whatsappMessage = copy.whatsappText.service(service.title);

  return (
    <>
      <PageHeader
        title={service.title}
        description={detail.intro}
        crumbs={[{ label: copy.servicesPage.crumb, href: "/services" }, { label: service.title }]}
      >
        <BookButton service={service.slug} />
        <CallButton />
      </PageHeader>

      <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_360px] lg:py-20">
        {/* Main content */}
        <div className="space-y-14">
          {/* Prices first: most visitors want to know the cost before anything else */}
          <section aria-labelledby="pricing">
            <h2 id="pricing" className="flex items-center gap-3 text-2xl font-bold sm:text-3xl">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <IndianRupee className="size-6" />
              </span>
              {copy.serviceDetail.pricingTitle}
            </h2>
            <ul className="mt-6 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white">
              {[inspectionLine, ...getPricing(service.slug, service.title)].map((item) => (
                <li key={item.label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-5 py-4">
                  <span className="flex items-baseline gap-2.5">
                    <span aria-hidden="true" className="size-2 shrink-0 translate-y-[-2px] rounded-full bg-primary" />
                    <span>
                      <span className="font-medium">
                        {item.label}
                        {item.note && <span className="ml-1.5 text-sm font-normal text-muted-foreground">({item.note})</span>}
                      </span>
                      {item.details && <span className="mt-1 block text-sm text-muted-foreground">{item.details}</span>}
                    </span>
                  </span>
                  <span
                    className={
                      item.price === undefined
                        ? "text-sm text-muted-foreground"
                        : "text-lg font-extrabold text-primary"
                    }
                  >
                    {formatPrice(item)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">{copy.serviceDetail.pricingNote}</p>
            <BookButton service={service.slug} className="mt-5" />
          </section>

          <section>
            <h2 className="flex items-center gap-3 text-2xl font-bold sm:text-3xl">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <CircleAlert className="size-6" />
              </span>
              {copy.serviceDetail.whenTitle(service.title)}
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {detail.signs.map((s) => (
                <li key={s} className="flex gap-3 rounded-xl border border-border bg-white p-4">
                  <CircleAlert className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="flex items-center gap-3 text-2xl font-bold sm:text-3xl">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon className="size-6" />
              </span>
              {copy.serviceDetail.whatWeDo}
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
              <strong>{copy.serviceDetail.inspectionStrong}</strong> {copy.serviceDetail.inspectionText}
            </p>

            {/* On phones the sidebar booking card only appears after ALL the content,
                so offer booking right after "what we do" — where the visitor decides. */}
            <div className="mt-6 rounded-2xl border-2 border-primary/20 bg-white p-5 lg:hidden">
              <p className="text-lg font-bold">{copy.serviceDetail.inlineCtaTitle}</p>
              <p className="mt-1 text-muted-foreground">{copy.serviceDetail.inlineCtaText}</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <BookButton service={service.slug} className="w-full" />
                <WhatsAppButton message={whatsappMessage} className="w-full" />
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold sm:text-3xl">{copy.serviceDetail.faqTitle}</h2>
            <div className="mt-4 rounded-2xl border border-border bg-white px-6">
              <FaqList faqs={detail.faqs} />
              <FaqJsonLd faqs={detail.faqs} />
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold sm:text-3xl">{copy.serviceDetail.nearYou(service.title)}</h2>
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
            <h2 className="text-xl font-bold">{copy.serviceDetail.bookTitle(service.title)}</h2>
            <p className="mt-2 text-muted-foreground">{copy.serviceDetail.bookText}</p>
            <a href={telHref()} className="mt-5 block text-2xl font-extrabold text-primary">
              {formatPhone(business.phones.primary)}
            </a>
            <p className="text-sm text-muted-foreground">{copy.common.hoursDetail}</p>
            <div className="mt-6 grid gap-3">
              <BookButton className="w-full" service={service.slug} />
              <CallButton className="w-full" />
              <WhatsAppButton className="w-full" message={whatsappMessage} />
            </div>
          </div>
          <EmergencyLine className="mt-4" />
        </aside>
      </Container>

      {related.length > 0 && (
        <section className="bg-muted/50 py-16">
          <Container>
            <h2 className="text-2xl font-bold sm:text-3xl">{copy.serviceDetail.related}</h2>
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
