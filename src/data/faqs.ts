import { business } from "./business";

export type Faq = { question: string; answer: string };

/**
 * DRAFT FAQs written from the facts on the client's old website.
 * TODO(confirm): client must review every answer before launch.
 * These also feed the FAQPage structured data in Phase 12.
 */
export const homeFaqs: Faq[] = [
  {
    question: "My AC has broken down. What should I do right now?",
    answer: `Switch the AC off at the wall to protect the compressor, then call our emergency line on ${business.phones.emergency}. Tell us what you see (no cooling, water leaking, tripping, strange noise) and we'll get a technician on the way as quickly as possible.`,
  },
  {
    question: "How much is the inspection charge?",
    answer: `Our technician visit and inspection charge is ₹${business.inspectionCharge} per visit. After checking your AC, the technician explains the problem and tells you the cost before starting any repair work.`,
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
      "You can call us, send a WhatsApp message, or fill in the booking form on this website. We will contact you to confirm a convenient date and time.",
  },
  {
    question: "Do you service ACs in offices and shops?",
    answer:
      "Yes. We handle both residential and commercial AC service, repair and installation.",
  },
  {
    question: "How often should I service my AC?",
    answer:
      "In Chennai's hot climate, ACs that run daily usually benefit from a general service every 3–4 months. Regular cleaning keeps cooling efficient and helps prevent bigger repairs.",
  },
  {
    question: "My AC is cooling less. Does it always need gas filling?",
    answer:
      "Not always. Low cooling can also be caused by dirty filters or coils, a faulty sensor or a fan problem. Our technician checks the cause first and only recommends gas filling if the refrigerant is actually low.",
  },
];
