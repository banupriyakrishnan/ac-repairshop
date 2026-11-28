import { ExternalLink, Quote } from "lucide-react";

import { Container } from "@/components/shared/container";
import { DevTodo } from "@/components/shared/dev-todo";
import { RatingNote, Stars } from "@/components/shared/rating";
import { SectionHeading } from "@/components/shared/section-heading";
import { copy } from "@/data/copy";
import { testimonials } from "@/data/testimonials";
import { trustStats } from "@/data/trust";

/**
 * Real Google reviews: 1 column on phones, 3 on desktop.
 * Each card: stars → the specific result (quoted) → review → name · area.
 * Hidden on the live site until reviews are added to src/data/testimonials.ts.
 */
export function TestimonialsSection() {
  if (testimonials.length === 0) {
    return (
      <Container className="py-8">
        <DevTodo>Testimonials section (3 columns) — paste real Google reviews into src/data/testimonials.ts</DevTodo>
      </Container>
    );
  }

  const t = copy.testimonials;
  return (
    <section className="bg-muted/50 py-20 lg:py-24">
      <Container>
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <RatingNote className="mt-4 flex w-full" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.slice(0, 6).map((r) => (
            <figure key={r.name + r.text} className="flex flex-col rounded-2xl border border-border bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <Stars rating={r.rating} />
                <Quote aria-hidden="true" className="size-7 text-primary/20" />
              </div>
              {r.result && <p className="mt-4 text-lg font-bold leading-snug">“{r.result}”</p>}
              <blockquote className="mt-3 flex-1 leading-relaxed text-foreground/85">“{r.text}”</blockquote>
              <figcaption className="mt-5 border-t border-border pt-4 text-sm">
                <span className="font-semibold">{r.name}</span>
                {r.area && <span className="text-muted-foreground"> · {r.area}</span>}
                <span className="block text-xs text-muted-foreground">{t.via(r.source)}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        {trustStats.googleReviewsUrl && (
          <p className="mt-8 text-center">
            <a
              href={trustStats.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-1.5 font-semibold text-primary underline underline-offset-4"
            >
              {t.readAll}
              <ExternalLink aria-hidden="true" className="size-4" />
            </a>
          </p>
        )}
      </Container>
    </section>
  );
}
