import { Container } from "@/components/shared/container";
import { CallButton } from "@/components/shared/cta-buttons";
import { FaqList } from "@/components/shared/faq-list";
import { SectionHeading } from "@/components/shared/section-heading";
import { homeFaqs } from "@/data/faqs";

export function FaqSection() {
  return (
    <section id="faq" className="bg-muted/50 py-20 lg:py-24">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Frequently asked questions"
            description="Can't find your answer? Just give us a call — we're happy to help."
          />
          <CallButton className="mt-8" />
        </div>
        <div className="rounded-2xl border border-border bg-white px-6 shadow-sm">
          <FaqList faqs={homeFaqs} />
        </div>
      </Container>
    </section>
  );
}
