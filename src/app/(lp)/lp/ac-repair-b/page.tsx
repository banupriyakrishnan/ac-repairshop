import type { Metadata } from "next";

import { AcRepairLanding } from "@/components/lp/ac-repair-landing";
import { copy } from "@/data/copy";

// Visitors reach this through /lp/ac-repair (src/proxy.ts picks a or b). Never indexed.
export const metadata: Metadata = {
  title: { absolute: copy.lp.metaTitle },
  description: copy.lp.metaDescription,
  robots: { index: false, follow: false },
};

export default function LandingB() {
  return <AcRepairLanding variant="b" />;
}
