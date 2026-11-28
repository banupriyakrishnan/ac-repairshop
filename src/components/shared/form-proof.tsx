import { DevTodo } from "@/components/shared/dev-todo";
import { RatingNote, Stars } from "@/components/shared/rating";
import { shortTestimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

/**
 * 2 short real reviews + the Google rating, placed right next to a form:
 * the moment a visitor hesitates before typing their number.
 * Renders nothing on the live site until reviews exist.
 */
export function FormProof({ count = 2, className }: { count?: number; className?: string }) {
  const quotes = shortTestimonials(count);
  if (quotes.length === 0) {
    return <DevTodo className={className}>{count} short reviews + Google rating next to this form (src/data/testimonials.ts)</DevTodo>;
  }

  return (
    <div className={cn("grid gap-3", className)}>
      <RatingNote className="justify-start" />
      {quotes.map((q) => (
        <figure key={q.name + q.quote} className="rounded-xl border border-border bg-muted/40 p-4 text-sm">
          <Stars rating={q.rating} />
          <blockquote className="mt-2 leading-relaxed text-foreground/85">“{q.quote}”</blockquote>
          <figcaption className="mt-2 font-semibold">
            {q.name}
            {q.area && <span className="font-normal text-muted-foreground"> · {q.area}</span>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
