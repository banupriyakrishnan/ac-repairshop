import type { Metadata } from "next";
import Link from "next/link";
import { Home } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FloatingActionsFallback, MobileBarSpacer } from "@/components/layout/floating-actions";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/shared/container";
import { BookButton, CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { copy } from "@/data/copy";

export const metadata: Metadata = { title: copy.meta.notFoundTitle };

/**
 * Custom 404 page. It lives at the app root (outside the (site) group) so it
 * catches every unknown URL — so we add the header/footer here ourselves.
 * Even a "page not found" visitor should be one tap away from calling.
 */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Container className="py-24 text-center">
          <p className="text-6xl font-extrabold text-primary">404</p>
          <h1 className="mt-4 text-3xl font-bold">{copy.notFound.title}</h1>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">{copy.notFound.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <BookButton />
            <CallButton />
            <WhatsAppButton />
            <Button asChild size="xl" variant="outline">
              <Link href="/">
                <Home /> {copy.notFound.goHome}
              </Link>
            </Button>
          </div>
        </Container>
      </main>
      <SiteFooter />
      <MobileBarSpacer />
      <FloatingActionsFallback />
    </>
  );
}
