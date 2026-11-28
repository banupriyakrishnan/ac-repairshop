import type { Metadata } from "next";

import { AreasSection } from "@/components/home/areas-section";
import { FaqSection } from "@/components/home/faq-section";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { ServicesSection } from "@/components/home/services-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { TrustBar } from "@/components/home/trust-bar";
import { RecentJobs } from "@/components/home/recent-jobs";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { ContactSection } from "@/components/shared/contact-section";
import { CtaBand } from "@/components/shared/cta-band";
import { InlineCta } from "@/components/shared/cta-buttons";
import { copy } from "@/data/copy";

export const metadata: Metadata = {
  // `absolute` skips the "%s | Sri Sai Cooling System" template from the root layout
  title: { absolute: copy.meta.homeTitle },
  description: copy.meta.homeDescription,
  alternates: { canonical: "/" },
};

/**
 * Homepage. Section order follows the visitor's decision journey:
 * problem + offer (hero) → trust bar → what we fix → proof (why us, reviews, job photos)
 * → process → coverage → doubts → contact.
 *
 * PRIMARY CTA ("Book My ₹99 Inspection", the only orange button) appears:
 *   1. in the hero                     2. after the services grid
 *   3. right after the proof           4. after "How it works" (CTA band)
 *   5. after the FAQ (final CTA band)  + the mobile sticky bar on every screen.
 * On this page every Book button scrolls to the hero form (#book) instead of
 * sending the visitor to another page.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesSection />
      <WhyChooseUs />
      <TestimonialsSection />
      <RecentJobs />
      <InlineCta href="#book" className="pb-16" />
      <HowItWorks />
      <CtaBand bookHref="#book" />
      <AreasSection />
      <FaqSection />
      <CtaBand title={copy.finalCta.title} text={copy.finalCta.text} bookHref="#book" />
      <ContactSection />
    </>
  );
}
