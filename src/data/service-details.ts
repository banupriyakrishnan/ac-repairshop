import type { Faq } from "./faqs";

export type ServiceDetail = {
  intro: string;
  signs: string[]; // "You may need this if…"
  includes: string[]; // "What we do"
  faqs: Faq[];
};

/**
 * Detailed content for each /services/<slug> page.
 * Written as general, honest AC know-how — no prices, timelines or guarantees
 * (except the ₹99 inspection that the client publishes).
 * TODO(confirm): client to review wording.
 */
export const serviceDetails: Record<string, ServiceDetail> = {
  "ac-installation": {
    intro:
      "Correct installation decides how well your AC cools and how long it lasts. Our technicians install new ACs and re-install units when you shift home or office.",
    signs: [
      "You bought a new AC and need it fitted",
      "You are moving house or office and need the AC shifted",
      "Your existing AC was installed poorly and leaks or vibrates",
      "You need the outdoor unit moved to a better location",
    ],
    includes: [
      "Site check for the best indoor and outdoor unit position",
      "Secure mounting of indoor and outdoor units",
      "Copper piping, insulation, drain pipe and electrical connection",
      "Vacuuming / leak check of the piping before start-up",
      "Test run and cooling check, plus usage tips",
    ],
    faqs: [
      {
        question: "Do you uninstall and re-install ACs when shifting?",
        answer: "Yes. We can uninstall your AC at the old location and install it at the new one.",
      },
      {
        question: "Will extra copper pipe cost more?",
        answer: "Additional materials such as extra pipe, stand or wiring depend on your site. The technician will explain any extra material cost before starting.",
      },
    ],
  },

  "ac-general-service": {
    intro:
      "A general AC service cleans the parts that collect dust and dirt so your AC cools faster, runs quieter and uses less power. It is the most common service we do.",
    signs: [
      "Cooling is weaker than before",
      "Bad smell when the AC starts",
      "Dust coming out of the vents",
      "It has been more than 3–4 months since the last service",
    ],
    includes: [
      "Air filter removal, wash and refit",
      "Indoor coil and blower cleaning",
      "Drain tray and drain pipe flushing",
      "Outdoor unit cleaning",
      "Gas pressure and cooling performance check",
    ],
    faqs: [
      {
        question: "What is the difference between general service and chemical cleaning?",
        answer: "General service is routine cleaning with water. Chemical cleaning uses a coil cleaning solution for heavy dirt build-up and is recommended when general service no longer restores cooling.",
      },
    ],
  },

  "ac-gas-filling": {
    intro:
      "An AC only loses refrigerant gas when there is a leak. We find and fix the leak first, then refill the gas to the correct pressure — so you don't need a refill again soon.",
    signs: [
      "AC runs but the air is not cold",
      "Ice on the copper pipes or indoor coil",
      "Hissing or bubbling sound from the pipes",
      "Outdoor unit runs but cooling is very low",
    ],
    includes: [
      "Gas pressure check to confirm the refrigerant is low",
      "Leak detection on pipes, joints and coils",
      "Leak repair / brazing where needed",
      "Vacuuming and gas refill to the right pressure",
      "Cooling test after refill",
    ],
    faqs: [
      {
        question: "Does every AC need gas filling every year?",
        answer: "No. A healthy AC keeps its gas for years. If it needs regular refills, there is a leak that should be repaired.",
      },
    ],
  },

  "ac-chemical-cleaning": {
    intro:
      "Chemical cleaning (jet / foam wash) removes stubborn dirt, grease and fungus from the indoor and outdoor coils that normal cleaning cannot reach.",
    signs: [
      "Cooling is weak even after normal service",
      "Musty or bad smell from the AC",
      "Coils look black or clogged",
      "AC used heavily in a dusty area or near a kitchen",
    ],
    includes: [
      "Coil cleaning solution applied to indoor and outdoor coils",
      "Pressure wash of coils, blower and drain tray",
      "Filter wash and refit",
      "Cooling performance check",
    ],
    faqs: [
      {
        question: "Is chemical cleaning safe for my AC?",
        answer: "Yes, when done with the right AC coil cleaning solution and rinsed properly. It is designed for AC coils.",
      },
    ],
  },

  "ac-water-leakage-repair": {
    intro:
      "Water dripping from the indoor unit can damage walls and floors. It is usually caused by a blocked drain, a dirty filter or poor installation slope — all of which we can fix.",
    signs: [
      "Water dripping from the indoor unit",
      "Water stains on the wall below the AC",
      "Gurgling sound from the indoor unit",
      "Drain pipe outside is dry while the AC runs",
    ],
    includes: [
      "Drain pipe and drain tray cleaning",
      "Check and correct the indoor unit slope",
      "Filter and coil cleaning if they cause icing",
      "Drain pipe repair or replacement where needed",
    ],
    faqs: [
      {
        question: "Can low gas cause water leakage?",
        answer: "Yes. Low gas can cause ice on the coil, and the melting ice can overflow the drain tray. Our technician checks for this too.",
      },
    ],
  },

  "ac-low-cooling-repair": {
    intro:
      "If your AC runs but doesn't cool the room properly, there can be several causes. We diagnose the actual reason instead of guessing.",
    signs: [
      "Room takes very long to cool",
      "Air from the AC is not cold enough",
      "Outdoor unit fan or compressor keeps stopping",
      "Cooling drops in the afternoon heat",
    ],
    includes: [
      "Filter, coil and airflow check",
      "Gas pressure check",
      "Outdoor fan, capacitor and compressor check",
      "Sensor and thermostat check",
      "Repair of the identified cause, with cost explained first",
    ],
    faqs: [
      {
        question: "Will you fill gas directly for low cooling?",
        answer: "No. Low cooling is often caused by dirt, a fan or a capacitor issue. We only recommend gas filling if the pressure is actually low.",
      },
    ],
  },

  "ac-pipe-leakage-repair": {
    intro:
      "Leaks in the copper pipes or joints let refrigerant escape and reduce cooling. We trace the leak and repair it properly before refilling gas.",
    signs: [
      "Frequent need for gas filling",
      "Oily marks on pipe joints",
      "Hissing sound near the pipes",
      "Cooling drops a few weeks after a gas refill",
    ],
    includes: [
      "Leak detection on pipes, flare nuts and joints",
      "Brazing / re-flaring of leaking joints",
      "Pipe section replacement where needed",
      "Pressure test before gas refill",
    ],
    faqs: [
      {
        question: "Why does gas leak from the pipes?",
        answer: "Common causes are loose flare joints, corrosion, or damage to the pipe during installation or shifting.",
      },
    ],
  },

  "ac-ice-formation-repair": {
    intro:
      "Ice on the indoor coil or copper pipes means something is wrong — usually low airflow or low gas. Running the AC like this can damage the compressor.",
    signs: [
      "Ice or frost on the indoor coil or pipes",
      "Water dripping after the AC is switched off",
      "Very weak airflow from the vents",
      "AC cools at first, then stops cooling",
    ],
    includes: [
      "Filter and coil cleaning to restore airflow",
      "Blower motor and fan check",
      "Gas pressure check and leak repair if needed",
      "Sensor check",
    ],
    faqs: [
      {
        question: "Should I keep using the AC if there is ice?",
        answer: "It's best to switch it off and book a check. Running an iced-up AC for long can strain the compressor.",
      },
    ],
  },

  "ac-pcb-board-repair": {
    intro:
      "The PCB (printed circuit board) is the brain of your AC. Power surges and moisture can damage it, causing the AC to stop working or behave strangely.",
    signs: [
      "AC does not respond to the remote",
      "Error code or blinking lights on the display",
      "AC switches on and off by itself",
      "AC stopped working after a power cut or voltage fluctuation",
    ],
    includes: [
      "PCB diagnosis and error code check",
      "Component-level repair where possible",
      "PCB replacement guidance if repair isn't possible",
      "Voltage protection advice",
    ],
    faqs: [
      {
        question: "Is it better to repair or replace the PCB?",
        answer: "It depends on the fault. Many PCB faults can be repaired; the technician will advise you after checking.",
      },
    ],
  },

  "ac-compressor-replacement": {
    intro:
      "The compressor is the heart of your AC. When it fails, the AC will not cool at all. We test it properly before recommending replacement.",
    signs: [
      "Outdoor unit fan runs but no cooling",
      "Loud noise or vibration from the outdoor unit",
      "Circuit breaker trips when the AC starts",
      "Outdoor unit doesn't start at all",
    ],
    includes: [
      "Compressor and capacitor testing",
      "Check for related faults (gas, PCB, wiring)",
      "Compressor replacement with your approval",
      "Vacuuming, gas filling and full cooling test",
    ],
    faqs: [
      {
        question: "Is it always the compressor if the AC doesn't cool?",
        answer: "No. A failed capacitor or low gas can look like a compressor failure. We test before recommending a replacement.",
      },
    ],
  },

  "ac-condenser-coil-replacement": {
    intro:
      "The condenser coil in the outdoor unit releases heat from your room. Corrosion or damage can cause leaks and poor cooling, and sometimes the coil needs replacing.",
    signs: [
      "Repeated gas leaks from the outdoor coil",
      "Visible corrosion or damaged fins",
      "Outdoor unit very hot with poor cooling",
    ],
    includes: [
      "Coil inspection and leak test",
      "Repair where possible",
      "Coil replacement with your approval",
      "Vacuuming, gas filling and cooling test",
    ],
    faqs: [
      {
        question: "Why do condenser coils corrode?",
        answer: "Outdoor units are exposed to humidity, dust and pollution. Regular cleaning helps them last longer.",
      },
    ],
  },

  "ac-stabilizer-installation-repair": {
    intro:
      "Voltage fluctuations can damage your AC's compressor and PCB. A properly fitted stabilizer protects your AC, and we also repair faulty stabilizers.",
    signs: [
      "Frequent voltage fluctuations in your area",
      "New AC that needs a stabilizer fitted",
      "Stabilizer showing errors or clicking repeatedly",
      "AC trips when voltage drops",
    ],
    includes: [
      "Stabilizer mounting and wiring",
      "Stabilizer fault diagnosis and repair",
      "Input/output voltage check",
      "Advice on the right stabilizer capacity for your AC",
    ],
    faqs: [
      {
        question: "Does an inverter AC need a stabilizer?",
        answer: "Many inverter ACs handle a wider voltage range, but if your area has severe fluctuations a stabilizer can still help. Ask our technician for advice.",
      },
    ],
  },

  "ac-sensor-repair": {
    intro:
      "Temperature sensors tell your AC when to cool and when to stop. A faulty sensor can make the AC over-cool, under-cool or show error codes.",
    signs: [
      "AC doesn't stop cooling or stops too early",
      "Room temperature doesn't match the setting",
      "Error code on the display",
      "Compressor switches on and off frequently",
    ],
    includes: [
      "Room and coil sensor testing",
      "Sensor replacement where needed",
      "Thermostat and PCB check",
    ],
    faqs: [
      {
        question: "Can a sensor fault cause ice formation?",
        answer: "Yes. If the coil sensor reads wrong, the AC may keep cooling and form ice on the coil.",
      },
    ],
  },

  "ac-not-turning-on-repair": {
    intro:
      "If your AC doesn't turn on at all, the cause may be power supply, the remote, the PCB, or a safety cut-off. We find the fault and fix it.",
    signs: [
      "No display or lights on the indoor unit",
      "AC doesn't respond to the remote",
      "Circuit breaker trips when switching on",
      "Indoor unit turns on but outdoor unit doesn't",
    ],
    includes: [
      "Power supply, plug and breaker check",
      "Remote and receiver check",
      "PCB, capacitor and wiring check",
      "Repair of the identified fault, cost explained first",
    ],
    faqs: [
      {
        question: "What should I check before calling?",
        answer: "Check that the power socket and breaker are on and replace the remote batteries. If it still doesn't start, call us.",
      },
    ],
  },

  "ac-remote-repair": {
    intro:
      "A faulty remote can make a working AC unusable. We check whether the problem is the remote or the AC's receiver and fix it.",
    signs: [
      "AC doesn't respond even with new batteries",
      "Remote display is blank or faded",
      "Some buttons don't work",
    ],
    includes: [
      "Remote and receiver testing",
      "Remote repair where possible",
      "Guidance on a compatible replacement remote",
    ],
    faqs: [
      {
        question: "Is it the remote or the AC?",
        answer: "We test both. Sometimes the receiver on the indoor unit's PCB is the actual fault.",
      },
    ],
  },

  "ac-maintenance": {
    intro:
      "Regular maintenance keeps your AC running efficiently and helps catch small problems before they become expensive. Ideal for homes, shops and offices with multiple ACs.",
    signs: [
      "You have several ACs at home, shop or office",
      "Your ACs run for long hours every day",
      "You want to avoid sudden breakdowns in summer",
    ],
    includes: [
      "Scheduled general servicing",
      "Electrical connection and component check",
      "Gas pressure and cooling check",
      "Report of any parts that need attention",
    ],
    faqs: [
      {
        question: "Do you offer maintenance for offices and shops?",
        answer: "Yes. Call us with the number and type of ACs and we will discuss a suitable schedule.",
      },
    ],
  },
};
