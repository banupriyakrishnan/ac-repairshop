import { z } from "zod";

import { areas } from "@/data/areas";
import { services } from "@/data/services";

/**
 * ONE schema, used in TWO places:
 *  1. In the browser (React Hook Form) — instant error messages while typing.
 *  2. On the server (Server Action)     — the real security check, because
 *     anyone can bypass browser code and send data directly.
 */

/* ---------- Dropdown options ---------- */

export const areaOptions = [
  ...areas.map((a) => ({ value: a.slug, label: a.name })),
  { value: "other", label: "Other / Nearby area" },
];

export const serviceOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.title })),
  { value: "not-sure", label: "Not sure / Other problem" },
];

export const acTypeOptions = [
  { value: "split", label: "Split AC" },
  { value: "window", label: "Window AC" },
  { value: "cassette", label: "Cassette AC" },
  { value: "tower", label: "Tower / Floor-standing AC" },
  { value: "not-sure", label: "Not sure" },
];

export const timeSlotOptions = [
  { value: "morning", label: "Morning (9 AM – 12 PM)" },
  { value: "afternoon", label: "Afternoon (12 – 3 PM)" },
  { value: "evening", label: "Evening (3 – 6 PM)" },
  { value: "any", label: "Any time" },
]; // TODO(confirm): match the client's real working hours

/** Which form a lead came from ("exit-intent" = desktop exit pop-up, "lp-ac-repair" = Phase 6 landing page). */
export const leadSources = ["hero", "booking", "popup", "exit-intent", "contact", "lp-ac-repair"] as const;

const valuesOf = (opts: { value: string }[]) => opts.map((o) => o.value);

/* ---------- Helpers ---------- */

/** Today's date in India as "YYYY-MM-DD" (the en-CA locale formats dates this way). */
export function todayIST() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

function addDays(isoDate: string, days: number) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/**
 * Accepts "98765 43210", "+91 98765-43210", "09876543210" … and
 * normalises to "9876543210". Indian mobiles start with 6, 7, 8 or 9.
 */
const phoneSchema = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, ""))
  .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"));

/* ---------- Tracking (page, UTM params, A/B variant) ---------- */

const short = (max: number) => z.string().trim().max(max).optional();

export const trackingSchema = z.object({
  page: short(200), // path the form was submitted on, e.g. "/services/ac-gas-filling"
  landingPage: short(200), // first page of the visit
  referrer: short(300),
  utm_source: short(100),
  utm_medium: short(100),
  utm_campaign: short(150),
  utm_term: short(150),
  utm_content: short(150),
  gclid: short(200), // Google Ads click ID
  variant: short(20), // A/B test variant (Phase 6), e.g. "a" | "b"
});
export type Tracking = z.infer<typeof trackingSchema>;

/* ---------- The schema ---------- */

export const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(60, "Name is too long")
    // \p{L} = letters in any language, \p{M} = combining marks (needed for Tamil/Hindi vowel signs like ே ்)
    .regex(/^[\p{L}\p{M} .'-]+$/u, "Name can only contain letters"),

  phone: phoneSchema,

  email: z
    .string()
    .trim()
    .max(100, "Email is too long")
    .refine((v) => v === "" || z.email().safeParse(v).success, "Enter a valid email address")
    .optional(),

  // Optional since Phase 3: the quick form asks for it in step 2 (after the lead is saved).
  area: z
    .string()
    .refine((v) => v === "" || valuesOf(areaOptions).includes(v), "Please select your area")
    .optional(),

  service: z.string().refine((v) => valuesOf(serviceOptions).includes(v), "Please select a service"),

  acType: z
    .string()
    .refine((v) => v === "" || valuesOf(acTypeOptions).includes(v), "Please select a valid AC type")
    .optional(),

  message: z.string().trim().max(500, "Please keep it under 500 characters").optional(),

  preferredDate: z
    .string()
    .refine(
      (v) => v === "" || (/^\d{4}-\d{2}-\d{2}$/.test(v) && v >= todayIST() && v <= addDays(todayIST(), 60)),
      "Choose a date from today up to 60 days ahead",
    )
    .optional(),

  preferredTime: z
    .string()
    .refine((v) => v === "" || valuesOf(timeSlotOptions).includes(v), "Please select a valid time")
    .optional(),

  source: z.enum(leadSources),

  /** Honeypot: hidden from humans. Bots fill every field, so a value here = spam. */
  company: z.string().optional(),

  /** Where the lead came from (filled in by the browser, not typed by the visitor). */
  tracking: z.lazy(() => trackingSchema).optional(),
});

/** What the form holds while typing (before transforms). */
export type LeadInput = z.input<typeof leadSchema>;
/** Clean data after validation (e.g. phone normalised). */
export type LeadData = z.output<typeof leadSchema>;

/* ---------- Step 2 of the quick form (optional extra details) ---------- */

export const leadCodeSchema = z.string().regex(/^SSC-\d{8}-\d{4}$/, "Invalid booking ID");

export const leadDetailsSchema = z.object({
  leadCode: leadCodeSchema,
  token: z.string().max(64), // HMAC returned by step 1 (proves it's the same visitor)
  name: leadSchema.shape.name, // only used to thread the follow-up email
  service: leadSchema.shape.service,
  area: leadSchema.shape.area,
  preferredTime: leadSchema.shape.preferredTime,
  company: z.string().optional(), // honeypot again
});
export type LeadDetailsInput = z.input<typeof leadDetailsSchema>;
export type LeadDetails = z.output<typeof leadDetailsSchema>;
