import { Suspense } from "react";

import { Container } from "@/components/shared/container";
import { BookButton, CallButton } from "@/components/shared/cta-buttons";
import { copy } from "@/data/copy";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";
import { NavLinks, NavLinksFallback } from "./nav-links";
import { TopBar } from "./top-bar";

/**
 * Server component. Only the interactive bits (NavLinks, MobileNav)
 * are client components, so very little JavaScript is sent to the browser.
 */
export function SiteHeader() {
  return (
    <>
      <TopBar />
      <header className="sticky top-0 z-40 border-b border-border/70 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
        <Container className="flex h-16 items-center justify-between gap-4 lg:h-20">
          <Logo />

          <div className="hidden lg:block">
            <Suspense fallback={<NavLinksFallback />}>
              <NavLinks />
            </Suspense>
          </div>

          <div className="flex items-center gap-2">
            <CallButton size="lg" showNumber className="hidden h-10 px-4 sm:inline-flex" />
            <BookButton size="lg" label={copy.cta.primaryShort} className="hidden h-10 px-4 lg:inline-flex" />
            <div className="lg:hidden">
              <MobileNav />
            </div>
          </div>
        </Container>
      </header>
    </>
  );
}
