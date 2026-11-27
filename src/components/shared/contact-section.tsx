import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { Container } from "@/components/shared/container";
import { CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  business,
  formatPhone,
  fullAddress,
  mapsEmbedSrc,
  mapsLink,
  telHref,
} from "@/data/business";
import { copy } from "@/data/copy";

/** Contact details + Google Map. Reused on the homepage and contact page. */
export function ContactSection() {
  const rows = [
    {
      icon: Phone,
      label: copy.contactSection.phone,
      content: (
        <div className="space-y-1">
          {Object.entries(business.phones).map(([key, num]) => (
            <a key={key} href={telHref(num)} className="block font-medium hover:text-primary">
              {formatPhone(num)}
              {key === "emergency" && <span className="ml-1 text-sm text-muted-foreground">({copy.common.emergency})</span>}
            </a>
          ))}
        </div>
      ),
    },
    {
      icon: Mail,
      label: copy.contactSection.email,
      content: (
        <a href={`mailto:${business.email}`} className="break-all font-medium hover:text-primary">
          {business.email}
        </a>
      ),
    },
    {
      icon: MapPin,
      label: copy.contactSection.address,
      content: (
        <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-primary">
          {fullAddress}
        </a>
      ),
    },
    { icon: Clock, label: copy.contactSection.hours, content: <span className="font-medium">{copy.common.hoursDetail}</span> },
  ];

  return (
    <section id="contact" className="py-20 lg:py-24">
      <Container>
        <SectionHeading eyebrow={copy.contactSection.eyebrow} title={copy.contactSection.title} />
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
            <ul className="space-y-6">
              {rows.map(({ icon: Icon, label, content }) => (
                <li key={label} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <p className="text-sm text-muted-foreground">{label}</p>
                    {content}
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <CallButton />
              <WhatsAppButton />
            </div>
          </div>

          <div className="min-h-80 overflow-hidden rounded-2xl border border-border shadow-sm">
            {/* Plain Google Maps embed: free, no API key needed. loading="lazy" so it
                doesn't slow down the page until the visitor scrolls to it. */}
            <iframe
              title={copy.contactSection.mapTitle}
              src={mapsEmbedSrc}
              className="h-full min-h-80 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
