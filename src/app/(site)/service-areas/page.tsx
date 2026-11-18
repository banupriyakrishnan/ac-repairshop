import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

import { Container } from "@/components/shared/container";
import { CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { CtaBand } from "@/components/shared/cta-band";
import { PageHeader } from "@/components/shared/page-header";
import { areas } from "@/data/areas";
import { business, fullAddress } from "@/data/business";

export const metadata: Metadata = {
  title: "Service Areas – AC Repair Near You in South Chennai",
  description: `${business.name} provides doorstep AC service in ${areas.map((a) => a.name).join(", ")}.`,
  alternates: { canonical: "/service-areas" },
};

export default function ServiceAreasPage() {
  return (
    <>
      <PageHeader
        title="AC Service Areas"
        description={`Based in Chitlapakkam, we provide doorstep AC repair, service and installation across ${areas.length} areas of South Chennai.`}
        crumbs={[{ label: "Service Areas" }]}
      >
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
              <h2 className="mt-4 text-xl font-semibold">AC Service in {a.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">Also covering {a.nearby.join(", ")}.</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                View details <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-12 text-center text-muted-foreground">
          Our base: <span className="font-medium text-foreground">{fullAddress}</span>. Not in this list? Call us — we may still be able to help.
        </p>
      </Container>

      <CtaBand />
    </>
  );
}
