import { Star } from "lucide-react";

import { DevTodo } from "@/components/shared/dev-todo";
import { trustHintParts } from "@/data/trust";
import { cn } from "@/lib/utils";

/**
 * One-line trust hint above the fold: "★ 4.8 on Google (126 reviews) · 12+ years · …".
 * Shows ONLY the figures filled in src/data/trust.ts.
 * Nothing filled in → nothing on the live site, a dashed TODO box in `npm run dev`.
 */
export function TrustHint({ className }: { className?: string }) {
  const parts = trustHintParts();

  if (parts.length === 0) {
    return (
      <DevTodo tone="dark" className={className}>
        trust hint (Google rating · years · ACs serviced) — fill in src/data/trust.ts
      </DevTodo>
    );
  }

  return (
    <p className={cn("flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-white/90", className)}>
      <Star aria-hidden="true" className="size-4 fill-amber-400 text-amber-400" />
      {parts.join(" · ")}
    </p>
  );
}
