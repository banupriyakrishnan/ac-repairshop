import Link from "next/link";
import { cacheLife } from "next/cache";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { Container } from "@/components/shared/container";
import {
  business,
  formatPhone,
  fullAddress,
  mapsLink,
  telHref,
} from "@/data/business";
import { areas } from "@/data/areas";
import { popularServices } from "@/data/services";
import { mainNav } from "@/data/navigation";
import { copy } from "@/data/copy";
import { Logo } from "./logo";

/**
 * With Cache Components, `new Date()` must be cached or deferred to request time.
 * The year only changes once a year, so caching it for a day is perfect.
 */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
      {children}
    </h3>
  );
}

export function SiteFooter() {
  const linkClass = "text-white/70 transition-colors hover:text-white";

  return (
    <footer className="bg-navy text-sm text-white/70">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* About */}
        <div>
          <Logo variant="light" />
          <p className="mt-4 leading-relaxed">{copy.meta.description}</p>
        </div>

        {/* Services */}
        <div>
          <FooterHeading>{copy.footer.popularServices}</FooterHeading>
          <ul className="space-y-2.5">
            {popularServices.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={linkClass}>
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="font-semibold text-sky-300 hover:text-sky-200">
                {copy.footer.viewAllServices}
              </Link>
            </li>
          </ul>
        </div>

        {/* Areas + quick links */}
        <div>
          <FooterHeading>{copy.footer.serviceAreas}</FooterHeading>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={`/service-areas/${a.slug}`} className={linkClass}>
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
          <FooterHeading>
            <span className="mt-8 block">{copy.footer.quickLinks}</span>
          </FooterHeading>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
            {mainNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={linkClass}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <FooterHeading>{copy.footer.contactUs}</FooterHeading>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-sky-300" />
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {fullAddress}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-5 shrink-0 text-sky-300" />
              <div className="space-y-1">
                <a href={telHref(business.phones.primary)} className={`block ${linkClass}`}>
                  {formatPhone(business.phones.primary)}
                </a>
                <a href={telHref(business.phones.secondary)} className={`block ${linkClass}`}>
                  {formatPhone(business.phones.secondary)}
                </a>
                <a href={telHref(business.phones.emergency)} className={`block ${linkClass}`}>
                  {formatPhone(business.phones.emergency)}{" "}
                  <span className="text-xs text-sky-300">({copy.common.emergency})</span>
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-5 shrink-0 text-sky-300" />
              <a href={`mailto:${business.email}`} className={`break-all ${linkClass}`}>
                {business.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 text-sky-300" />
              <span>{copy.common.hoursDetail}</span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-xs sm:flex-row">
          <p>
            © <CurrentYear /> {business.name}. {copy.footer.rights}
          </p>
          <p>{copy.footer.tagline}</p>
        </Container>
      </div>
    </footer>
  );
}
