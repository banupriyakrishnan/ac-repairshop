import { Building, Clock, House, IndianRupee } from "lucide-react";

import { Container } from "@/components/shared/container";
import { business } from "@/data/business";

/** Quick facts bar under the hero. Only facts from the client's site — no invented numbers. */
export function TrustStrip() {
  const items = [
    { icon: IndianRupee, title: `₹${business.inspectionCharge} Inspection`, text: "Clear charge per visit" },
    { icon: House, title: "Doorstep Service", text: "We come to you" },
    { icon: Building, title: "Homes & Businesses", text: "Residential & commercial" },
    { icon: Clock, title: business.hours.label, text: "Book by call or WhatsApp" },
  ];

  return (
    <section className="border-b border-border bg-white">
      <Container className="grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
              <Icon className="size-5" />
            </span>
            <div>
              <p className="font-semibold leading-tight">{title}</p>
              <p className="text-sm text-muted-foreground">{text}</p>
            </div>
          </div>
        ))}
      </Container>
      <Container className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 border-t border-border py-4 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">Brands we service:</span>
        {business.brands.map((b) => (
          <span key={b} className="font-semibold tracking-wide text-foreground/60">
            {b}
          </span>
        ))}
        <span>& more</span>
      </Container>
    </section>
  );
}
