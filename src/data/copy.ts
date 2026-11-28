import { areas } from "@/data/areas";
import { business } from "@/data/business";

/**
 * All site text in one place (edit wording here, not in the components).
 *
 * Tone guide:
 *  - Talk like a friendly local technician: "we", "you", short sentences.
 *  - Lead with the visitor's problem, then the fix.
 *  - Only facts the client has given us — no "best in Chennai", no invented numbers.
 *  - Money is always ₹ with the amount from data/business.ts.
 */

const rupees = (n: number) => `₹${n}`;
const fee = rupees(business.inspectionCharge);

export const copy = {
  meta: {
    defaultTitle: `AC Repair & Service in Chromepet, Chitlapakkam | ${business.name}`,
    description:
      "Doorstep AC repair, servicing, gas filling and installation for homes and businesses in Chromepet, Chitlapakkam, Pallavaram, Tambaram and nearby areas of Chennai.",
    homeTitle: `AC Repair & Service in Chromepet, Chitlapakkam, Pallavaram | ${business.name}`,
    homeDescription: `Doorstep AC repair, service, gas filling and installation in Chromepet, Chitlapakkam, Pallavaram, Tambaram & nearby. ${fee} inspection visit. Call ${business.phones.primary}.`,
    servicesTitle: "AC Services – Repair, Gas Filling, Installation",
    servicesDescription: `All AC services by ${business.name}: installation, general service, gas filling, chemical cleaning, PCB, compressor, water leakage and more in Chromepet, Pallavaram & Tambaram.`,
    serviceTitle: (service: string) => `${service} in Chromepet, Pallavaram & Tambaram`,
    serviceDescription: (service: string, short: string) =>
      `${service} at your doorstep in Chromepet, Chitlapakkam, Pallavaram, Tambaram & nearby. ${short} Inspection ${fee}. Call ${business.phones.primary}.`,
    areasTitle: "Service Areas – AC Repair Near You in South Chennai",
    areasDescription: (areaList: string) => `${business.name} provides doorstep AC service in ${areaList}.`,
    areaTitle: (area: string) => `AC Service & Repair in ${area}`,
    areaDescription: (area: string, nearby: string) =>
      `Doorstep AC repair, service, gas filling and installation in ${area} and nearby (${nearby}). Inspection ${fee}. Call ${business.phones.primary}.`,
    aboutTitle: "About Us",
    aboutDescription: `${business.name} is a local AC repair and service company based in Chitlapakkam, Chennai, serving homes and businesses across South Chennai.`,
    bookTitle: "Book AC Service Online",
    bookDescription: `Book AC repair, service, gas filling or installation online with ${business.name}. Inspection visit ${fee}.`,
    contactTitle: "Contact Us",
    contactDescription: (address: string) =>
      `Contact ${business.name}: call ${business.phones.primary}, WhatsApp or email ${business.email}. ${address}.`,
    galleryTitle: "Gallery – Our AC Work",
    galleryDescription: `Photos of AC installation, servicing and repair work by ${business.name} in Chromepet, Chitlapakkam, Pallavaram and nearby areas.`,
    notFoundTitle: "Page not found",
  },

  /**
   * CTA wording — verb first, first person ("My"), says what you GET.
   * `primary` is the ONLY orange button on the site.
   * `variants` = shortlist for the A/B test (Phase 6): the client picks 2.
   */
  cta: {
    primary: `Book My ${fee} Inspection`,
    primaryShort: `Book ${fee} Visit`, // header + sticky bar (tight space)
    callBack: "Get My Call Back", // quick form submit
    orCall: "or call",
    variants: [
      `Book My ${fee} Inspection`,
      "Get My Call Back",
      `Get My AC Checked for ${fee}`,
      "Send a Technician to My Home",
      `Fix My AC – Book ${fee} Visit`,
      "Tell Me the Cost First",
      `Book My ${fee} AC Check-Up`,
      "Call Me Back About My AC",
      "Get My AC Cooling Again",
      "Book My Doorstep Visit",
    ],
  },

  common: {
    callNow: "Call Now",
    whatsapp: "WhatsApp Us",
    bookService: "Book a Service",
    bookNow: "Book Now",
    bookShort: "Book",
    callAria: `Call ${business.name}`,
    whatsappAria: `Chat with ${business.name} on WhatsApp`,
    emergency: "Emergency",
    hoursLabel: "Mon – Sat",
    hoursDetail: "Monday to Saturday",
    learnMore: "Learn more",
    viewDetails: "View details",
  },



  /** Pre-filled WhatsApp messages (sent to the business). */
  whatsappText: {
    general: `Hi ${business.name}, I need AC service. Please call me back.`,
    service: (service: string) => `Hi, I need ${service}. Please call me back.`,
    area: (area: string) => `Hi, I need AC service at ${area}. Please call me back.`,
    /** Sticky bar on pages where we don't know the area: invites them to type it. */
    askArea: `Hi ${business.name}, I need AC service. My area is: `,
    serviceAskArea: (service: string) => `Hi, I need ${service}. My area is: `,
    booking: (code: string) =>
      `Hi ${business.name}, my booking ID is ${code}. Please confirm my AC service visit.`,
  },

  topBar: {
    inspection: `Inspection: ${fee} per visit`,
    emergency: "AC breakdown? Call now:",
  },

  /**
   * Emergency line wording. Urgent, but only promises what the client offers:
   * an emergency number. No "24/7" and no arrival times unless the client confirms them.
   */
  emergency: {
    label: "Emergency line",
    title: "AC broken down? Don't sweat it out.",
    text: "Call our emergency line right now and tell us what's wrong. The sooner you call, the sooner we're on our way.",
    short: "AC broken down? Call our emergency line now:",
    button: "Emergency Call",
    callAria: `Call the ${business.name} emergency line`,
  },

  /**
   * H1 formula: [desired outcome] for [target customer] without [main pain].
   * Chosen option #4 (Phase 1). Keep both area names in the H1 for local SEO.
   */
  hero: {
    badge: `Doorstep AC service in ${areas.length} South Chennai areas`,
    titleQuestion: "AC not cooling?",
    titleStart: "Get it fixed at home in",
    titleHighlight: "Chromepet & Chitlapakkam",
    titleEnd: "with no hidden charges.",
    /** The 3 proof points under the H1 (only claims the client has published). */
    proof: [
      `${fee} doorstep inspection`,
      "Cost told before any work starts",
      // Short so it stays on one line at 375px; brand names are listed in the trust strip below.
      "All major AC brands serviced",
    ],
    emergencyLabel: "AC broken down? Emergency line:",
    emergencyLabelShort: "Emergency line:",
    whatsappMessage: `Hi ${business.name}, my AC is not cooling. Please call me back.`,
  },

  quickEnquiry: {
    title: "Talk to us first, then decide",
    text: "Leave your number and we'll call you back. Nothing is booked until you agree a time.",
  },

  /** Trust bar under the hero. The figures themselves live in src/data/trust.ts. */
  trust: {
    label: "Why customers trust us",
    brands: "Brands we service:",
    andMore: "& more",
  },

  servicesSection: {
    eyebrow: "Our Services",
    title: "Find your AC problem and see what it costs",
    description: "Each service shows what's included and a typical price range, so you know before anyone comes.",
    viewAll: (count: number) => `See all ${count} services`,
  },

  why: {
    eyebrow: "Why Choose Us",
    title: "No surprise bills. No guesswork.",
    description: "Here's what you can expect from the moment you call.",
    // Features rewritten as what YOU get. Drafts + critique: docs/copy/phase-5-workshop.md
    reasons: [
      {
        title: "The real fault, not a guess",
        text: "Our technicians work on home and commercial ACs, so they look for the cause, not just the symptom.",
      },
      {
        title: "You know the exact cost before we touch your AC",
        text: `${fee} inspection visit. The technician tells you the repair cost, and no work starts until you say yes.`,
      },
      {
        title: "A team from your side of Chennai",
        text: `Based in Chitlapakkam and covering ${areas.length} South Chennai areas, not someone sent from across the city.`,
      },
      {
        title: "One number for every AC problem",
        text: "Cleaning, gas, PCB, compressor or a new installation: you don't need a different person for each job.",
      },
      {
        title: "Whatever brand you own",
        text: `${business.brands.join(", ")} and other major brands.`,
      },
      {
        title: "Book the way you like",
        text: "Call, WhatsApp, or a 3-field form. We call you back to fix a time that suits you.",
      },
    ],
  },

  how: {
    eyebrow: "How It Works",
    title: "What happens after you book",
    steps: [
      { title: "You tell us the problem", text: "Call, WhatsApp or the 3-field form." },
      { title: "We call you back", text: `To fix a day and time that suits you (${business.hours.label}).` },
      { title: `${fee} check at your place`, text: "The technician finds the fault and tells you the exact cost." },
      { title: "You decide, then we fix it", text: "Only after your yes. Then we test the cooling with you." },
    ],
  },

  areasSection: {
    eyebrow: "Service Areas",
    title: "Do we come to your area?",
    description: `Our technicians visit homes, shops and offices across these ${areas.length} South Chennai areas. Live nearby? Call to check.`,
    chip: (area: string) => `AC Service in ${area}`,
    notListed: "Don't see your area?",
    notListedCta: "Call us to check",
  },

  testimonials: {
    eyebrow: "Reviews",
    title: "What customers in South Chennai say",
    via: (source: string) => `Review on ${source}`,
    readAll: "Read all our reviews on Google",
  },

  recentJobs: {
    eyebrow: "Recent jobs",
    title: "Real ACs we've fixed, before and after",
    before: "Before",
    after: "After",
  },

  ctaBand: {
    title: "Stop guessing what's wrong with your AC",
    text: `For ${fee}, a technician checks it at your place and tells you the exact cost before any work starts.`,
  },

  /**
   * Google Ads landing page /lp/ac-repair (A/B test: only the H1 differs, see src/data/ab-tests.ts).
   * Same promises as the homepage, nothing new claimed.
   */
  lp: {
    metaTitle: `AC Repair at Home in Chromepet & Chitlapakkam – ${fee} Inspection`,
    metaDescription: `Doorstep AC repair in Chromepet, Chitlapakkam & nearby. ${fee} inspection, exact cost told before any work starts. All major brands.`,
    eyebrow: "Doorstep AC repair · Chromepet, Chitlapakkam & nearby",
    formTitle: `Get your AC checked for ${fee}`,
    formText: "Leave your number. We call you back to fix a time. Nothing is booked until you agree.",
    benefitsTitle: "What you get",
    stepsTitle: "3 steps to cool air",
    steps: [
      { title: "Tell us the problem", text: "Leave your number above, call or WhatsApp. We call you back to fix a time." },
      { title: `${fee} check at your place`, text: "The technician finds the fault and tells you the exact cost." },
      { title: "You decide, then we fix it", text: "Only after your yes. Then we test the cooling with you." },
    ],
    faqTitle: "Quick answers",
    finalTitle: `Book your ${fee} inspection`,
    finalText: "Leave your number and we'll call you back, or call us right now.",
  },

  /** Seasonal offer strip (src/data/offer.ts): states the real end date, no countdown. */
  offer: {
    ends: (date: string) => `Ends ${date}.`,
  },

  /** Last CTA on the homepage, after the FAQ. */
  finalCta: {
    title: "Still unsure? Ask before you book",
    text: `Call or WhatsApp with your AC problem; asking costs nothing. Or book your ${fee} inspection now.`,
  },

  faqSection: {
    eyebrow: "FAQ",
    title: "Straight answers before you book",
    description: "Price, gas filling, brands, areas. Can't find your question? Call or WhatsApp us.",
  },

  contactSection: {
    eyebrow: "Contact Us",
    title: "Reach us the way you like",
    phone: "Phone",
    email: "Email",
    address: "Address",
    hours: "Working hours",
    mapTitle: `Map showing ${business.name}`,
  },

  footer: {
    popularServices: "Popular Services",
    viewAllServices: "View all services →",
    serviceAreas: "Service Areas",
    quickLinks: "Quick Links",
    contactUs: "Contact Us",
    rights: "All rights reserved.",
    tagline: "AC Repair & Service in Chromepet, Chitlapakkam, Pallavaram & Tambaram",
  },

  servicesPage: {
    crumb: "Services",
    title: "Our AC Services",
    description: `From routine servicing to compressor replacement — all at your doorstep. Inspection visit ${fee}.`,
    groups: {
      Servicing: { title: "AC Servicing & Cleaning", text: "Keep your AC cooling well and running efficiently." },
      Repair: { title: "AC Repairs", text: "Diagnosis and repair of everyday and complex AC problems." },
      Installation: { title: "Installation & Fitting", text: "New AC installation, shifting and stabilizer fitting." },
    },
    ctaTitle: "Not sure which service you need?",
    ctaText: "Tell us the problem on a call or WhatsApp — we'll guide you.",
  },

  serviceDetail: {
    whenTitle: (service: string) => `When do you need ${service.toLowerCase()}?`,
    whatWeDo: "What we do",
    pricingTitle: "Pricing",
    pricingNote: `Final cost is confirmed by the technician after inspection — before any work starts. No surprises.`,
    inspectionStrong: `Inspection visit: ${fee}.`,
    inspectionText: "The technician checks your AC and tells you the repair cost before starting any work.",
    inlineCtaTitle: "Want this sorted?",
    inlineCtaText: "Book a visit or WhatsApp us — we'll confirm a time that suits you.",
    faqTitle: "Frequently asked questions",
    nearYou: (service: string) => `${service} near you`,
    bookTitle: (service: string) => `Book ${service}`,
    bookText: "Call or WhatsApp us — we'll fix a visit time that suits you.",
    related: "Related services",
  },

  areasPage: {
    crumb: "Service Areas",
    title: "AC Service Areas",
    description: (count: number) =>
      `Based in Chitlapakkam, we provide doorstep AC repair, service and installation across ${count} areas of South Chennai.`,
    card: (area: string) => `AC Service in ${area}`,
    alsoCovering: (list: string) => `Also covering ${list}.`,
    base: "Our base:",
    notListed: "Not on the list? Call us — we may still be able to help.",
  },

  areaPage: {
    title: (area: string) => `AC Service & Repair in ${area}`,
    alsoNear: (area: string) => `Also covering near ${area}:`,
    eyebrow: (area: string) => `Services in ${area}`,
    sectionTitle: (area: string) => `AC services we offer in ${area}`,
    sectionText: `Inspection visit ${fee}. The technician explains the cost before starting any work.`,
    bookLabel: (area: string) => `Book My ${fee} Visit in ${area}`,
    otherAreas: "Other areas we serve",
    ctaTitle: (area: string) => `Need AC service in ${area}?`,
  },

  about: {
    crumb: "About Us",
    title: `About ${business.name}`,
    description: "Your local AC service team in Chitlapakkam, Chennai.",
    whoTitle: "Who we are",
    p1: `${business.name} is an AC repair and service company based in Chitlapakkam, Chennai. We provide doorstep AC installation, servicing and repair for both homes and businesses.`,
    p2: (brands: string) =>
      `Our technicians handle everything from routine servicing and gas filling to PCB and compressor repairs — for ${brands} and other major brands.`,
    p3: `We keep things simple: a ${fee} inspection visit, a clear explanation of the problem, and the cost shared with you before any work starts.`,
    whatWeDoTitle: "What we do",
    whatWeDo: [
      "AC installation and shifting",
      "General service and chemical cleaning",
      "Gas filling and leak repair",
      "PCB, sensor and compressor repairs",
      "Stabilizer fitting and repair",
      "Maintenance for homes, shops and offices",
    ],
    whereTitle: "Where we work",
    where: (address: string, areaList: string) => `From our base at ${address}, we serve ${areaList}.`,
  },

  book: {
    crumb: "Book a Service",
    title: "Book an AC Service",
    description: "Fill in your details and we'll call you to confirm the visit.",
    formTitle: "Your service details",
    formHint: "Fields marked * are required. Takes less than a minute.",
    preferTalk: "Prefer to talk?",
    inspection: `Inspection visit ${fee}. Repair cost explained before work starts.`,
    workingDays: "Working days: Monday to Saturday",
  },

  contactPage: {
    crumb: "Contact",
    title: "Contact Us",
    description: "Call, WhatsApp, email or drop by. For the quickest reply, call or WhatsApp.",
    formTitle: "Request a call back",
    formText: "Leave your details and we'll call you.",
  },

  gallery: {
    crumb: "Gallery",
    title: "Our Work",
    description: "A look at AC installations, servicing and repairs done by our team.",
    emptyTitle: "Photos coming soon",
    emptyText:
      "We're adding photos of our recent jobs. Meanwhile, call or WhatsApp us with your AC problem — we're happy to help.",
  },

  notFound: {
    title: "Page not found",
    text: "This page doesn't exist — but if your AC needs help, we're just a call away.",
    goHome: "Go to Home",
  },

  form: {
    name: "Your name",
    phone: "Mobile number",
    email: "Email",
    area: "Your area",
    service: "Service needed",
    acType: "AC type",
    preferredDate: "Preferred date",
    preferredTime: "Preferred time",
    message: "Describe the problem",
    namePlaceholder: "e.g. Ramesh Kumar",
    phonePlaceholder: "10-digit mobile number",
    emailPlaceholder: "you@example.com",
    areaPlaceholder: "Select area",
    servicePlaceholder: "Select service",
    acTypePlaceholder: "Select AC type",
    timePlaceholder: "Select a time slot",
    messagePlaceholder: "e.g. AC is running but not cooling, water dripping from indoor unit…",
    sending: "Sending…",
    submitFull: `Book My ${fee} Inspection`,
    submitQuick: "Get My Call Back",
    privacy: `Your details are only used to contact you about this service. Inspection ${fee}/visit.`,
    genericError: `Something went wrong. Please call us on ${business.phones.primary}.`,
  },

  popup: {
    trigger: "Get My Call Back",
    title: "Get a Free Call Back",
    text: "Leave your number — we'll call you to sort out your AC.",
  },

  /** Desktop exit-intent pop-up: a useful reason to stay, not a nag. */
  exitIntent: {
    title: "Before you go: know your repair cost first",
    text: `Leave your number and we'll call you back. Our technician checks your AC (${fee}) and tells you the exact cost before any work starts.`,
    close: "No thanks",
  },

  /** Step 2 of the quick form (the lead is already saved at this point). */
  step2: {
    saved: (firstName: string) => `Thanks ${firstName}, your request is saved!`,
    helps: "Two optional details help the technician plan the visit:",
    send: "Send Details",
    skip: "Skip, just call me",
  },

  thankYou: {
    metaTitle: "Thank you",
    title: "Thank you, your request is in!",
    /** Uses business.callbackMinutes when the client confirms it; until then a promise we can keep. */
    expectation: (minutes: number | null) =>
      minutes
        ? `We'll call you within ${minutes} minutes (${business.hours.detail}) to fix a visit time.`
        : "We'll call you back shortly to fix a visit time.",
    hoursNote: `Working days: ${business.hours.detail}.`,
    bookingId: "Your booking ID",
    bookingIdHint: "Keep it handy: just say it on the call or WhatsApp.",
    nextTitle: "What happens next",
    next: [
      "We call you to fix a date and time that suits you.",
      `The technician visits and checks your AC (${fee} inspection).`,
      "You hear the exact cost before any work starts, and you decide.",
    ],
    urgent: "Can't wait? Reach us right now:",
    whatsapp: (code: string) => `Hi ${business.name}, my booking ID is ${code}. Please confirm my AC service visit.`,
    home: "Back to the homepage",
  },
};
