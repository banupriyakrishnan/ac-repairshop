import type { Metadata } from "next";

import { LeadForm } from "@/components/forms/lead-form";
import { Container } from "@/components/shared/container";
import { ContactSection } from "@/components/shared/contact-section";
import { BookButton, CallButton } from "@/components/shared/cta-buttons";
import { PageHeader } from "@/components/shared/page-header";
import { business, fullAddress } from "@/data/business";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${business.name}: call ${business.phones.primary}, WhatsApp or email ${business.email}. ${fullAddress}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        description="Call, WhatsApp, email or visit us. For the fastest response, call or WhatsApp."
        crumbs={[{ label: "Contact" }]}
      >
        <CallButton showNumber />
        <BookButton />
      </PageHeader>

      <Container className="pt-16 lg:pt-20">
        <div className="mx-auto max-w-xl rounded-3xl border border-border bg-white p-6 shadow-lg sm:p-8">
          <h2 className="text-2xl font-bold">Request a call back</h2>
          <p className="mb-6 mt-1 text-muted-foreground">Leave your details and we&apos;ll call you.</p>
          <LeadForm variant="quick" source="contact" />
        </div>
      </Container>

      <ContactSection />
    </>
  );
}
