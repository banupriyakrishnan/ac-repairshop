import type { Metadata } from "next";
import { Suspense } from "react";
import { ClipboardList, Clock, IndianRupee, Phone } from "lucide-react";

import { BookingForm } from "@/components/forms/booking-form";
import { LeadForm } from "@/components/forms/lead-form";
import { Container } from "@/components/shared/container";
import { CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { PageHeader } from "@/components/shared/page-header";
import { business, formatPhone, telHref } from "@/data/business";

export const metadata: Metadata = {
  title: "Book AC Service Online",
  description: `Book AC repair, service, gas filling or installation online with ${business.name}. Inspection visit ₹${business.inspectionCharge}.`,
  alternates: { canonical: "/book-service" },
};

export default function BookServicePage() {
  return (
    <>
      <PageHeader
        title="Book an AC Service"
        description="Fill in your details and we'll call you to confirm the visit."
        crumbs={[{ label: "Book a Service" }]}
      />

      <Container className="grid gap-10 py-16 lg:grid-cols-[1fr_360px] lg:py-20">
        <div className="rounded-3xl border border-border bg-white p-6 shadow-lg sm:p-8">
          <h2 className="flex items-center gap-3 text-2xl font-bold">
            <ClipboardList className="size-7 text-primary" />
            Your service details
          </h2>
          <p className="mb-6 mt-1 text-muted-foreground">Fields marked * are required. It takes less than a minute.</p>
          {/* Fallback = same form without URL pre-selection, shown in the static HTML */}
          <Suspense fallback={<LeadForm variant="full" source="booking" />}>
            <BookingForm />
          </Suspense>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold">Prefer to talk?</h2>
            <a href={telHref()} className="mt-3 flex items-center gap-2 text-2xl font-extrabold text-primary">
              <Phone className="size-6" />
              {formatPhone(business.phones.primary)}
            </a>
            <div className="mt-5 grid gap-3">
              <CallButton className="w-full" />
              <WhatsAppButton className="w-full" />
            </div>
          </div>
          <div className="space-y-4 rounded-2xl bg-secondary p-6 text-secondary-foreground">
            <p className="flex gap-3">
              <IndianRupee className="mt-0.5 size-5 shrink-0" />
              Inspection visit ₹{business.inspectionCharge}. Repair cost explained before work starts.
            </p>
            <p className="flex gap-3">
              <Clock className="mt-0.5 size-5 shrink-0" />
              Working days: {business.hours.detail}
            </p>
          </div>
        </aside>
      </Container>
    </>
  );
}
