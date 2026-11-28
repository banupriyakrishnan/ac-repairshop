import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

import { Container } from "@/components/shared/container";
import { BookButton, CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { CtaBand } from "@/components/shared/cta-band";
import { PageHeader } from "@/components/shared/page-header";
import { fullAddress } from "@/data/business";
import { areas } from "@/data/areas";
import { copy } from "@/data/copy";

export const metadata: Metadata = {
  title: copy.meta.areasTitle,
  description: copy.meta.areasDescription(areas.map((a) => a.name).join(", ")),
  alternates: { canonical: "/service-areas" },
};

export default async function ServiceAreasPage() {
  return (
    <>
      <PageHeader
        title={copy.areasPage.title}
        description={copy.areasPage.description(areas.length)}
        crumbs={[{ label: copy.areasPage.crumb }]}
      >
        <BookButton />
        <CallButton />
        <WhatsAppButton />
      </PageHeader>

      <Container className="py-16 lg:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a) => (
            <Link
              key={a.slug}
              href={`/service-areas/${a.slug}`}
              className="group rounded-2xl border border-border bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary group-hover:bg-primary group-hover:text-white">
                <MapPin className="size-5" />
              </span>
              <h2 className="mt-4 text-xl font-semibold">{copy.areasPage.card(a.name)}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{copy.areasPage.alsoCovering(a.nearby.join(", "))}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                {copy.common.viewDetails} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-12 text-center text-muted-foreground">
          {copy.areasPage.base} <span className="font-medium text-foreground">{fullAddress}</span>. {copy.areasPage.notListed}
        </p>
      </Container>

      <CtaBand />
    </>
  );
}
