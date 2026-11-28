import { BadgeIndianRupee, CalendarDays, MapPin, Star, ThumbsUp, Wrench, type LucideIcon } from "lucide-react";

import { Container } from "@/components/shared/container";
import { DevTodo } from "@/components/shared/dev-todo";
import { business } from "@/data/business";
import { copy } from "@/data/copy";
import { trustBarItems, trustStats, type TrustBarItem } from "@/data/trust";

const icons: Record<TrustBarItem["kind"], LucideIcon> = {
  rating: Star,
  years: CalendarDays,
  jobs: Wrench,
  areas: MapPin,
  fact: ThumbsUp,
};
const factIcons: LucideIcon[] = [BadgeIndianRupee, ThumbsUp, CalendarDays];

/**
 * Trust bar right under the hero: 4 figures at a glance + brands serviced.
 * Real figures (Google rating, years, ACs serviced) appear as soon as they're set
 * in src/data/trust.ts; until then the bar shows the area count plus plain facts.
 */
export function TrustBar() {
  const items = trustBarItems();
  const missing = [
    trustStats.googleRating === null && "Google rating",
    trustStats.yearsInBusiness === null && "years in business",
    trustStats.acsServiced === null && "ACs serviced",
  ].filter(Boolean);
  let fact = 0;

  return (
    <section aria-label={copy.trust.label} className="border-b border-border bg-white">
      <Container className="py-6 sm:py-8">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.kind === "fact" ? factIcons[fact++ % factIcons.length] : icons[item.kind];
            return (
              <li key={item.label} className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Icon aria-hidden="true" className={item.kind === "rating" ? "size-5 fill-amber-400 text-amber-400" : "size-5"} />
                </span>
                <div className="min-w-0">
                  <p className="text-xl font-extrabold leading-tight">{item.value}</p>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                </div>
              </li>
            );
          })}
        </ul>
        {missing.length > 0 && <DevTodo className="mt-4">trust bar — add {missing.join(", ")} in src/data/trust.ts</DevTodo>}
      </Container>
      <Container className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 border-t border-border py-4 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">{copy.trust.brands}</span>
        {business.brands.map((b) => (
          <span key={b} className="font-semibold tracking-wide text-foreground/60">
            {b}
          </span>
        ))}
        <span>{copy.trust.andMore}</span>
      </Container>
    </section>
  );
}
