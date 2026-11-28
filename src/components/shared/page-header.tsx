import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Container } from "@/components/shared/container";

export type Crumb = { label: string; href?: string };

/**
 * Blue banner at the top of inner pages, with breadcrumbs.
 * Breadcrumbs help visitors (and Google) understand where they are.
 */
export function PageHeader({
  title,
  description,
  crumbs,
  children,
}: {
  title: string;
  description?: string;
  crumbs: Crumb[];
  children?: React.ReactNode; // optional buttons
}) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...crumbs];

  return (
    <section className="on-dark relative isolate overflow-hidden bg-navy text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_10%_0%,oklch(0.55_0.2_260/0.5),transparent),radial-gradient(40%_60%_at_100%_100%,oklch(0.7_0.14_230/0.3),transparent)]"
      />
      <Container className="py-12 lg:py-16">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
            {all.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3.5" />}
                {c.href && i < all.length - 1 ? (
                  <Link href={c.href} className="hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold sm:text-4xl lg:text-5xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-lg text-white/80">{description}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </Container>
    </section>
  );
}
