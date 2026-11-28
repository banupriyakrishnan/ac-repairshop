import { Container } from "@/components/shared/container";
import { BookButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { FaqJsonLd, FaqList } from "@/components/shared/faq-list";
import { SectionHeading } from "@/components/shared/section-heading";
import { homeFaqs } from "@/data/faqs";
import { copy } from "@/data/copy";

export function FaqSection() {
  return (
    <section id="faq" className="bg-muted/50 py-20 lg:py-24">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <SectionHeading
            align="left"
            eyebrow={copy.faqSection.eyebrow}
            title={copy.faqSection.title}
            description={copy.faqSection.description}
          />
          {/* Someone with a question often prefers to type it — offer WhatsApp next to the primary CTA */}
          <div className="mt-8 flex flex-wrap gap-3">
            <BookButton href="#book" />
            <WhatsAppButton />
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-white px-6 shadow-sm">
          <FaqList faqs={homeFaqs} />
          <FaqJsonLd faqs={homeFaqs} />
        </div>
      </Container>
    </section>
  );
}
