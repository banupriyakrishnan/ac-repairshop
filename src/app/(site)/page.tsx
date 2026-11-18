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
import { business } from "@/data/business";

export const metadata: Metadata = {
  // `absolute` skips the "%s | Sri Sai Cooling System" template from the root layout
  title: {
    absolute: `AC Repair & Service in Chromepet, Chitlapakkam, Pallavaram | ${business.name}`,
  },
  description: `Doorstep AC repair, service, gas filling and installation in Chromepet, Chitlapakkam, Pallavaram, Tambaram & nearby. ₹${business.inspectionCharge} inspection visit. Call ${business.phones.primary}.`,
  alternates: { canonical: "/" },
};

/**
 * Homepage. Section order follows the visitor's decision journey:
 * problem → solution (services) → trust → process → coverage → doubts (FAQ) → action.
 * CTAs appear at the top, middle and bottom so a visitor never has to scroll back.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesSection />
      <WhyChooseUs />
      <HowItWorks />
      <AreasSection />
      <TestimonialsSection />
      <CtaBand />
      <FaqSection />
      <ContactSection />
    </>
  );
}
