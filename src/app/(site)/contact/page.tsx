import type { Metadata } from "next";

import { LeadForm } from "@/components/forms/lead-form";
import { FormProof } from "@/components/shared/form-proof";
import { Container } from "@/components/shared/container";
import { ContactSection } from "@/components/shared/contact-section";
import { CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { PageHeader } from "@/components/shared/page-header";
import { fullAddress } from "@/data/business";
import { copy } from "@/data/copy";

export const metadata: Metadata = {
  title: copy.meta.contactTitle,
  description: copy.meta.contactDescription(fullAddress),
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  return (
    <>
      {/* Visitors on this page want to reach us now — instant channels first
          (the call-back form is right below, so no "Book" button here). */}
      <PageHeader title={copy.contactPage.title} description={copy.contactPage.description} crumbs={[{ label: copy.contactPage.crumb }]}>
        <CallButton showNumber />
        <WhatsAppButton />
      </PageHeader>

      <Container className="pt-16 lg:pt-20">
        <div className="mx-auto max-w-xl rounded-3xl border border-border bg-white p-6 shadow-lg sm:p-8">
          <h2 className="text-2xl font-bold">{copy.contactPage.formTitle}</h2>
          <p className="mb-6 mt-1 text-muted-foreground">{copy.contactPage.formText}</p>
          <LeadForm variant="quick" source="contact" />
          <FormProof className="mt-6 border-t border-border pt-6" />
        </div>
      </Container>

      <ContactSection />
    </>
  );
}
