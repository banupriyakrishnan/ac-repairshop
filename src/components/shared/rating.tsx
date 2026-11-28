import { Star } from "lucide-react";

import { ratingText, trustStats } from "@/data/trust";
import { cn } from "@/lib/utils";

/** Row of 5 stars, `rating` of them filled (rounded to the nearest whole star). */
export function Stars({ rating, className }: { rating: number; className?: string }) {
  const filled = Math.round(rating);
  return (
    <span className={cn("inline-flex gap-0.5", className)} role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={cn("size-4", i < filled ? "fill-amber-400 text-amber-400" : "fill-transparent text-amber-400/40")}
        />
      ))}
    </span>
  );
}

/**
 * "★★★★★ 4.8 on Google (126 reviews)" — placed next to CTAs.
 * Renders nothing until the real Google rating is set in src/data/trust.ts.
 * Links to the Google reviews when that URL is set (a claim you can check builds more trust).
 */
export function RatingNote({ className }: { className?: string }) {
  const text = ratingText();
  if (trustStats.googleRating === null || !text) return null;

  const inner = (
    <>
      <Stars rating={trustStats.googleRating} />
      <span>{text}</span>
    </>
  );
  const base = cn(
    "inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm font-medium text-muted-foreground on-dark:text-white/85",
    className,
  );

  return trustStats.googleReviewsUrl ? (
    <a href={trustStats.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className={cn(base, "min-h-12 hover:underline")}>
      {inner}
    </a>
  ) : (
    <p className={base}>{inner}</p>
  );
}
