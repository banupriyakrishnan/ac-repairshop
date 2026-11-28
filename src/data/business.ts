/**
 * Single source of truth for all business facts.
 *
 * Every value here was taken from the client's old website (acservicecentre.co.in).
 * Items marked `TODO(confirm)` MUST be confirmed with the client before launch.
 * Change a value here and it updates everywhere on the site.
 */

export const business = {
  name: "Sri Sai Cooling System",
  shortName: "Sri Sai Cooling",
  tagline: "AC Repair, Service & Installation in Chennai",
  description:
    "Doorstep AC repair, servicing, gas filling and installation for homes and businesses in Chromepet, Chitlapakkam, Pallavaram, Tambaram and nearby areas of Chennai.",

  // primary = main service number: every Call button, header, sticky bar.
  // emergency = shown only as the separate "Emergency line".
  // TODO(confirm): client to confirm the exact main service number + WhatsApp number.
  phones: {
    primary: "9710709517",
    secondary: "9791585228",
    emergency: "9941496226",
  },
  // TODO(confirm): the old site has no WhatsApp number — using the primary number for now.
  whatsapp: "9710709517",

  email: "srisaicoolingsystem@gmail.com",

  address: {
    street: "No. 5, Ragavendra Salai",
    locality: "Chitlapakkam",
    city: "Chennai",
    state: "Tamil Nadu",
    postalCode: "600064",
    country: "IN",
  },
  // Approximate coordinates from the Google Maps link on the old site.
  geo: { lat: 12.929, lng: 80.146 },

  // TODO(confirm): old site says only "Monday to Saturday" — get exact times.
  hours: {
    label: "Mon – Sat",
    detail: "Monday to Saturday",
  },

  // Promise on the thank-you page: "We'll call you within X minutes".
  // TODO(client): set a number the team can REALLY keep (e.g. 15). While null the
  // page says "We'll call you back shortly" instead of inventing a time.
  callbackMinutes: null as number | null,

  // TODO(confirm): still ₹99?
  inspectionCharge: 99,

  // From the old site's header. TODO(confirm): full list of brands serviced.
  brands: ["Samsung", "LG", "Voltas", "Panasonic"],

  // Used for canonical URLs. Switch to "https://www.acservicecentre.co.in"
  // only AFTER that domain points to this Vercel deployment.
  siteUrl: "https://ac-repairshop.vercel.app",
} as const;

/* ---------- Helpers for links (used by buttons everywhere) ---------- */

/** "9710709517" -> "+91 97107 09517" (readable on screen) */
export function formatPhone(num: string) {
  return `+91 ${num.slice(0, 5)} ${num.slice(5)}`;
}

/** "9710709517" -> "tel:+919710709517" (click-to-call) */
export function telHref(num: string = business.phones.primary) {
  return `tel:+91${num}`;
}

/** Opens WhatsApp chat with a pre-filled message. */
export function whatsappHref(
  message = `Hi ${business.name}, I need AC service. Please call me back.`,
) {
  return `https://wa.me/91${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const fullAddress = `${business.address.street}, ${business.address.locality}, ${business.address.city} - ${business.address.postalCode}`;

/** Free Google Maps embed (no API key). */
export const mapsEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  `${business.name}, ${fullAddress}`,
)}&output=embed`;

export const mapsLink =`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${business.name}, ${fullAddress}`,
)}`;
