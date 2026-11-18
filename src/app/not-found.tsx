import Link from "next/link";
import { Home } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FloatingActions } from "@/components/layout/floating-actions";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/shared/container";
import { CallButton } from "@/components/shared/cta-buttons";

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
          <h1 className="mt-4 text-3xl font-bold">Page not found</h1>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            The page you&apos;re looking for doesn&apos;t exist. But if your AC needs help, we&apos;re just a call away.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="xl" variant="outline">
              <Link href="/">
                <Home /> Go to Home
              </Link>
            </Button>
            <CallButton />
          </div>
        </Container>
      </main>
      <SiteFooter />
      <div className="h-16 bg-navy lg:hidden" aria-hidden="true" />
      <FloatingActions />
    </>
  );
}
