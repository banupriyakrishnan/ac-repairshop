import { Clock, IndianRupee, Mail, Phone } from "lucide-react";

import { Container } from "@/components/shared/container";
import { business, formatPhone, telHref } from "@/data/business";

/** Thin info strip above the navbar (hidden on small phones to save space). */
export function TopBar() {
  return (
    <div className="hidden bg-navy text-sm text-white/85 md:block">
      <Container className="flex h-10 items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5">
            <Clock className="size-4 text-sky-300" />
            {business.hours.detail}
          </span>
          <span className="flex items-center gap-1.5">
            <IndianRupee className="size-4 text-sky-300" />
            Inspection charge: ₹{business.inspectionCharge} per visit
          </span>
        </div>
        <div className="flex items-center gap-6">
          <a
            href={`mailto:${business.email}`}
            className="hidden items-center gap-1.5 hover:text-white lg:flex"
          >
            <Mail className="size-4 text-sky-300" />
            {business.email}
          </a>
          <a
            href={telHref(business.phones.emergency)}
            className="flex items-center gap-1.5 font-semibold text-white hover:underline"
          >
            <Phone className="size-4 text-sky-300" />
            Emergency: {formatPhone(business.phones.emergency)}
          </a>
        </div>
      </Container>
    </div>
  );
}
