export type Area = {
  slug: string; // used in the URL: /service-areas/<slug>
  name: string;
  intro: string; // unique text per page (Google ignores copy-paste area pages)
  nearby: string[]; // neighbourhoods also covered from this area
};

/** Service areas from the client's old site. TODO(confirm) with client. */
export const areas: Area[] = [
  {
    slug: "chromepet",
    name: "Chromepet",
    intro:
      "Chromepet is right next to our Chitlapakkam base, so homes and shops here are among the quickest for our technicians to reach.",
    nearby: ["Hasthinapuram", "Nemilichery", "Radha Nagar", "New Colony"],
  },
  {
    slug: "chitlapakkam",
    name: "Chitlapakkam",
    intro:
      "Our workshop is located on Ragavendra Salai, Chitlapakkam — this is our home area, and we serve homes and businesses across the locality.",
    nearby: ["Selaiyur", "Sembakkam", "Rajakilpakkam", "Tambaram East"],
  },
  {
    slug: "pallavaram",
    name: "Pallavaram",
    intro:
      "We provide doorstep AC repair, servicing and installation across Pallavaram, from residential streets to shops along the GST Road.",
    nearby: ["Zamin Pallavaram", "Pammal", "Old Pallavaram", "Cantonment"],
  },
  {
    slug: "tambaram",
    name: "Tambaram",
    intro:
      "Our technicians cover both Tambaram East and Tambaram West for AC service, gas filling, repairs and new installations.",
    nearby: ["Tambaram East", "Tambaram West", "Selaiyur", "Camp Road"],
  },
  {
    slug: "meenambakkam",
    name: "Meenambakkam",
    intro:
      "Homes and offices in Meenambakkam can book our AC repair and maintenance services with a simple call or WhatsApp message.",
    nearby: ["Tirusulam", "Nanganallur", "Pallavaram", "Alandur"],
  },
  {
    slug: "keelkattalai",
    name: "Keelkattalai",
    intro:
      "We serve Keelkattalai and its surrounding residential areas for regular AC servicing, cooling problems and new AC fitting.",
    nearby: ["Kovilambakkam", "Madipakkam", "Nanganallur", "Pallavaram"],
  },
  {
    slug: "pallikaranai",
    name: "Pallikaranai",
    intro:
      "Apartments and independent houses in Pallikaranai can book our technicians for AC servicing, water leakage repair, gas filling and more.",
    nearby: ["Narayanapuram", "Kamakoti Nagar", "Medavakkam", "Velachery"],
  },
  {
    slug: "medavakkam",
    name: "Medavakkam",
    intro:
      "We provide AC installation, servicing and repair across Medavakkam's growing residential neighbourhoods.",
    nearby: ["Jalladianpet", "Kovilambakkam", "Pallikaranai", "Sembakkam"],
  },
  {
    slug: "madipakkam",
    name: "Madipakkam",
    intro:
      "From general AC servicing before summer to urgent cooling problems, we serve homes and shops throughout Madipakkam.",
    nearby: ["Puzhuthivakkam", "Keelkattalai", "Nanganallur", "Velachery"],
  },
  {
    slug: "velachery",
    name: "Velachery",
    intro:
      "Our technicians visit homes, offices and shops in Velachery for AC repair, servicing, gas filling and installation.",
    nearby: ["Adambakkam", "Taramani", "Madipakkam", "Pallikaranai"],
  },
];

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}
