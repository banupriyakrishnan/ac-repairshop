import { business } from "./business";

/**
 * FAQ entries. `answer: null` = NOT CONFIRMED by the client yet:
 * the question is hidden on the live site AND left out of the FAQPage schema
 * (in `npm run dev` it's listed in a TODO box). Write the client's real answer
 * in place of `null` to publish it. `todo` says what to ask.
 */
export type Faq = { question: string; answer: string | null; todo?: string };

const fee = `₹${business.inspectionCharge}`;

/** Homepage FAQ, ordered by the objections that stop people booking. */
export const homeFaqs: Faq[] = [
  {
    question: "Are there any hidden charges?",
    answer: `No. The technician visit and inspection is ${fee}. After checking your AC, the technician tells you the exact repair cost, and no work starts until you agree. Typical price ranges for each job are listed on every service page.`,
  },
  {
    question: `What if I don't go ahead with the repair after the inspection?`,
    answer: null,
    todo: `Confirm: do customers pay only the ${fee} inspection if they say no? Anything else (e.g. parts already opened)?`,
  },
  {
    question: "Can a technician come today?",
    answer: null,
    todo: "Confirm: same-day visits? For which areas / until what time of day? Never promise an arrival time the team can't keep.",
  },
  {
    question: "My AC is cooling less. Does it really need gas filling?",
    answer:
      "Not always. Low cooling is often caused by dirty filters or coils, a faulty sensor or a fan problem. The technician checks the cause first and only recommends gas filling if the refrigerant is actually low. If gas is low there is usually a leak somewhere, and refilling without fixing it means paying again when the gas leaks out, so ask about the leak too. You are told the cost of both before any work starts.",
  },
  {
    question: "Do you give a warranty on repairs?",
    answer: null,
    todo: "Confirm: warranty on repairs / parts / gas filling? How long, and what does it cover? Is it written on the bill?",
  },
  {
    question: "How can I pay?",
    answer: null,
    todo: "Confirm accepted payment methods: cash, UPI (GPay / PhonePe / Paytm), card, bank transfer for businesses?",
  },
  {
    question: "My AC has broken down. What should I do right now?",
    answer: `Switch the AC off at the wall to protect the compressor, then call our emergency line on ${business.phones.emergency}. Tell us what you see (no cooling, water leaking, tripping, strange noise) and we'll get a technician on the way as quickly as possible.`,
  },
  {
    question: "Which areas do you cover?",
    answer:
      "We provide doorstep AC service in Chromepet, Chitlapakkam, Pallavaram, Tambaram, Meenambakkam, Keelkattalai, Pallikaranai, Medavakkam, Madipakkam and Velachery. If you are nearby but not in this list, call us and we will let you know.",
  },
  {
    question: "Which AC brands and types do you service?",
    // TODO(confirm): AC types serviced (split / window / cassette etc.)
    answer: `We service ACs of major brands, including ${business.brands.join(", ")}. Call us with your AC brand and model if you are unsure.`,
  },
  {
    question: "How do I book a service?",
    answer:
      "Call us, send a WhatsApp message, or fill in the 3-field form on this website. We call you back to agree a date and time that suits you.",
  },
  {
    question: "Do you service ACs in offices and shops?",
    answer: "Yes. We handle both residential and commercial AC service, repair and installation.",
  },
  {
    question: "How often should I service my AC?",
    answer:
      "In Chennai's hot climate, ACs that run daily usually benefit from a general service every 3–4 months. Regular cleaning keeps cooling efficient and helps prevent bigger repairs.",
  },
];

/** Only the confirmed entries (what visitors and Google see). */
export function answered(faqs: Faq[]) {
  return faqs.filter((f): f is Faq & { answer: string } => typeof f.answer === "string" && f.answer.length > 0);
}

/** Entries still waiting for the client (shown in a dev-only TODO box). */
export function unanswered(faqs: Faq[]) {
  return faqs.filter((f) => !f.answer);
}
