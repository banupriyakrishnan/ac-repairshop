import { Quote, Star } from "lucide-react";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { testimonials } from "@/data/testimonials";

/** Renders nothing until verified reviews are added to src/data/testimonials.ts */
export function TestimonialsSection() {
  if (testimonials.length === 0) return null;

  return (
    <section className="bg-muted/50 py-20 lg:py-24">
      <Container>
        <SectionHeading eyebrow="Reviews" title="What our customers say" />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name + t.text} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
              <Quote className="size-8 text-primary/30" />
              {t.rating && (
                <div className="mt-3 flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              )}
              <blockquote className="mt-3 leading-relaxed text-foreground/90">“{t.text}”</blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold">{t.name}</span>
                {t.area && <span className="text-muted-foreground"> · {t.area}</span>}
                <span className="text-muted-foreground"> · via {t.source}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
