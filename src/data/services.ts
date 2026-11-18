import {
  AirVent,
  CircuitBoard,
  Cpu,
  Droplets,
  Fan,
  Gauge,
  PlugZap,
  Power,
  Radio,
  ScanLine,
  Settings,
  Snowflake,
  SprayCan,
  ThermometerSnowflake,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type ServiceCategory = "Installation" | "Servicing" | "Repair";

export type Service = {
  slug: string; // used in the URL: /services/<slug>
  title: string;
  short: string; // one-line summary for cards
  category: ServiceCategory;
  icon: LucideIcon;
  popular?: boolean; // shown in navbar / homepage first
};

/**
 * Services offered (from the client's old site, merged and cleaned up).
 * Detailed page content (symptoms, process, FAQs) is added in Phase 6.
 */
export const services: Service[] = [
  {
    slug: "ac-installation",
    title: "AC Installation",
    short: "New AC or shifting? Proper mounting, piping, wiring and test run.",
    category: "Installation",
    icon: AirVent,
    popular: true,
  },
  {
    slug: "ac-general-service",
    title: "AC General Service",
    short: "Filter, coil and drain cleaning to keep your AC cooling well.",
    category: "Servicing",
    icon: Settings,
    popular: true,
  },
  {
    slug: "ac-gas-filling",
    title: "AC Gas Filling",
    short: "Leak check and refrigerant top-up or refill for proper cooling.",
    category: "Repair",
    icon: Gauge,
    popular: true,
  },
  {
    slug: "ac-chemical-cleaning",
    title: "AC Chemical Cleaning",
    short: "Deep chemical wash of indoor and outdoor coils for heavy dirt.",
    category: "Servicing",
    icon: SprayCan,
    popular: true,
  },
  {
    slug: "ac-water-leakage-repair",
    title: "AC Water Leakage Repair",
    short: "Water dripping from the indoor unit? We clear and fix the drain.",
    category: "Repair",
    icon: Droplets,
    popular: true,
  },
  {
    slug: "ac-low-cooling-repair",
    title: "AC Low Cooling Repair",
    short: "AC running but not cooling enough? We find and fix the cause.",
    category: "Repair",
    icon: ThermometerSnowflake,
    popular: true,
  },
  {
    slug: "ac-pipe-leakage-repair",
    title: "AC Pipe Leakage Repair",
    short: "Locate and repair copper pipe and joint leaks.",
    category: "Repair",
    icon: Wrench,
  },
  {
    slug: "ac-ice-formation-repair",
    title: "AC Ice Formation Repair",
    short: "Ice on the coil or pipes? We fix the airflow or gas issue behind it.",
    category: "Repair",
    icon: Snowflake,
  },
  {
    slug: "ac-pcb-board-repair",
    title: "AC PCB Board Repair",
    short: "Diagnosis and repair of the AC control board and electronics.",
    category: "Repair",
    icon: CircuitBoard,
  },
  {
    slug: "ac-compressor-replacement",
    title: "AC Compressor Replacement",
    short: "Compressor testing and replacement when it has failed.",
    category: "Repair",
    icon: Cpu,
  },
  {
    slug: "ac-condenser-coil-replacement",
    title: "Condenser Coil Replacement",
    short: "Replacement of damaged or corroded outdoor condenser coils.",
    category: "Repair",
    icon: Fan,
  },
  {
    slug: "ac-stabilizer-installation-repair",
    title: "Stabilizer Installation & Repair",
    short: "Stabilizer fitting and repair to protect your AC from voltage swings.",
    category: "Installation",
    icon: PlugZap,
  },
  {
    slug: "ac-sensor-repair",
    title: "AC Sensor Repair",
    short: "Fix faulty temperature sensors and thermostat issues.",
    category: "Repair",
    icon: ScanLine,
  },
  {
    slug: "ac-not-turning-on-repair",
    title: "AC Not Turning On",
    short: "AC dead or tripping? We check power, PCB and components.",
    category: "Repair",
    icon: Power,
  },
  {
    slug: "ac-remote-repair",
    title: "AC Remote Repair",
    short: "Remote not working? Repair or replacement guidance.",
    category: "Repair",
    icon: Radio,
  },
  {
    slug: "ac-maintenance",
    title: "AC General Maintenance",
    short: "Regular check-ups for homes, shops and offices.",
    category: "Servicing",
    icon: Zap,
  },
];

export const popularServices = services.filter((s) => s.popular);

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
