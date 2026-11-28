import { FirstTouch } from "@/components/layout/first-touch";
import { FloatingActionsView, MobileBarSpacer } from "@/components/layout/floating-actions";
import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/shared/container";
import { CallButton } from "@/components/shared/cta-buttons";
import { business, fullAddress, whatsappHref } from "@/data/business";
import { copy } from "@/data/copy";

/**
 * Layout for paid-traffic landing pages (/lp/...).
 * Deliberately NO navigation menu and a logo that isn't a link: every exit
 * from the page is a lost click you paid for. Only: logo + phone, the page,
 * a one-line footer, and the mobile Call / WhatsApp / Book bar.
 */
export default function LandingLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <FirstTouch />
      <header className="sticky top-0 z-40 border-b border-border/70 bg-white/95 backdrop-blur">
        <Container className="flex h-16 items-center justify-between gap-3">
          <Logo link={false} />
          <CallButton size="lg" showNumber className="h-12 px-4" />
        </Container>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-navy py-6 text-center text-xs text-white/70">
        <Container>
          {business.name} · {fullAddress} · {business.hours.detail}
        </Container>
      </footer>
      <MobileBarSpacer />
      <FloatingActionsView whatsapp={whatsappHref(copy.hero.whatsappMessage)} bookHref="#lp-form" />
    </>
  );
}
