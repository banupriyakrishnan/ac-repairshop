import { business } from "./business";

/**
 * Price list shown as bullet points at the top of each service page.
 *
 * HOW TO FILL IN (client's real prices only — never guess):
 *   { label: "Split AC", price: 600 }               -> "Split AC ......... ₹600"
 *   { label: "Split AC", price: 600, from: true }   -> "Split AC .... from ₹600"
 *   { label: "Copper pipe", price: 800, note: "per metre" }
 *   { label: "Split AC", price: 1500, priceTo: 2500 } -> "Split AC ... ₹1,500 – ₹2,500"
 * Leave `price` out and the line shows "Quoted after inspection".
 *
 * TODO(confirm): get every price from the client before launch.
 */

export type PriceItem = {
  label: string;
  price?: number; // in rupees
  priceTo?: number; // upper end of an estimated range, in rupees
  from?: boolean; // true = "from ₹X" (final cost depends on the job)
  note?: string; // e.g. "per metre", "materials extra"
  details?: string; // longer "what's included" line shown under the label
};

export const pricing: Record<string, PriceItem[]> = {
  "ac-installation": [
    { label: "Split AC installation", price: 1500, priceTo: 2500 },
    { label: "Window AC installation", price: 500, priceTo: 1000 },
    { label: "Uninstall (when shifting)", price: 500, priceTo: 1000 },
    { label: "Extra copper pipe", price: 600, priceTo: 800, note: "per metre" },
  ],
  "ac-general-service": [
    { label: "Split AC", price: 500, priceTo: 800 },
    { label: "Window AC", price: 400, priceTo: 600 },
  ],
  "ac-gas-filling": [
    { label: "Gas top-up", price: 1500, priceTo: 3000 },
    {
      label: "Full gas refill (after leak repair)",
      price: 3000,
      priceTo: 5000,
      details: "Depends on the refrigerant and tonnage.",
    },
  ],
  "ac-chemical-cleaning": [
    { label: "Split AC", price: 1500, priceTo: 2500 },
    { label: "Window AC", price: 1000, priceTo: 1500 },
  ],
  "ac-water-leakage-repair": [
    {
      label: "AC water leakage repair",
      price: 500,
      priceTo: 900,
      details: "Covers drain pipe cleaning, blockage removal and indoor unit levelling.",
    },
  ],
  "ac-low-cooling-repair": [
    {
      label: "AC low cooling repair",
      price: 500,
      priceTo: 1200,
      details:
        "Includes cooling diagnostics, coil cleaning, sensor/capacitor check and airflow optimisation. Spare parts or gas refill charged extra if required.",
    },
  ],
  "ac-pipe-leakage-repair": [
    {
      label: "AC pipe leakage repair",
      price: 600,
      priceTo: 1500,
      details:
        "Covers leak detection, copper pipe brazing/welding and flare nut tightening. Gas refill charged extra if required.",
    },
  ],
  "ac-ice-formation-repair": [
    {
      label: "AC ice formation repair",
      price: 500,
      priceTo: 1200,
      details:
        "Covers airflow diagnostics, filter/coil cleaning and sensor check. Refrigerant top-up or spare parts charged extra if needed.",
    },
  ],
  "ac-pcb-board-repair": [
    {
      label: "AC PCB board repair",
      price: 1500,
      priceTo: 3500,
      details:
        "Covers circuit diagnostics, component-level repair and relay/IC replacement. Full PCB replacement or inverter PCB repairs charged separately based on brand and tonnage.",
    },
  ],
  "ac-compressor-replacement": [
    {
      label: "AC compressor replacement",
      price: 7000,
      priceTo: 12000,
      details: "Depends on the tonnage and model.",
    },
  ],
  "ac-condenser-coil-replacement": [
    { label: "Condenser coil replacement", price: 3500, priceTo: 6000 },
  ],
  "ac-sensor-repair": [{ label: "AC sensor repair", price: 500, priceTo: 1200 }],
  "ac-not-turning-on-repair": [
    {
      label: "Troubleshooting & minor repairs",
      price: 500,
      priceTo: 1500,
      details: "Depends on the fault.",
    },
  ],
  "ac-remote-repair": [{ label: "AC remote repair", price: 300, priceTo: 800 }],
  "ac-stabilizer-installation-repair": [
    { label: "Stabilizer installation & repair", price: 400, priceTo: 900 },
  ],
  "ac-maintenance": [{ label: "Homes, shops & offices", note: "depends on number of ACs" }],
};

/** Price lines for a service (falls back to a single line named after the service). */
export function getPricing(slug: string, serviceTitle: string): PriceItem[] {
  return pricing[slug] ?? [{ label: serviceTitle }];
}

const inr = new Intl.NumberFormat("en-IN");

/** "₹1,200", "₹1,200 – ₹2,500", "from ₹1,200" or "Quoted after inspection". */
export function formatPrice(item: PriceItem) {
  if (item.price === undefined) return "Quoted after inspection";
  const amount = `₹${inr.format(item.price)}`;
  if (item.priceTo !== undefined) return `${amount} – ₹${inr.format(item.priceTo)}`;
  return item.from ? `from ${amount}` : amount;
}

/** The one price the client has published: the inspection visit. */
export const inspectionLine: PriceItem = {
  label: "Technician visit & inspection",
  price: business.inspectionCharge,
};
