import type { Metadata } from "next";

import { AreasSection } from "@/components/home/areas-section";
import { FaqSection } from "@/components/home/faq-section";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { ServicesSection } from "@/components/home/services-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { TrustStrip } from "@/components/home/trust-strip";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { ContactSection } from "@/components/shared/contact-section";
import { CtaBand } from "@/components/shared/cta-band";
import { copy } from "@/data/copy";

export const metadata: Metadata = {
  // `absolute` skips the "%s | Sri Sai Cooling System" template from the root layout
  title: { absolute: copy.meta.homeTitle },
  description: copy.meta.homeDescription,
  alternates: { canonical: "/" },
};

/**
 * Homepage. Section order follows the visitor's decision journey:
 * problem → solution (services) → trust → process → ACT → coverage → doubts (FAQ) → contact.
 *
 * CTA rhythm (roughly one per screen, never two button rows back to back):
 *   Hero (Call/WhatsApp + call-back form) → Services (Book) → CTA band right after
 *   "How it works" (the moment the visitor knows what happens next) → FAQ (Call/WhatsApp)
 *   → Contact. The mobile bottom bar keeps Call/WhatsApp/Book one tap away throughout.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesSection />
      <WhyChooseUs />
      <HowItWorks />
      <CtaBand />
      <AreasSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
