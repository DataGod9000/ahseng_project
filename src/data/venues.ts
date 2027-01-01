export type Package = {
  name: string;
  basis: "per-person" | "fixed" | "on-request";
  price?: number;
  minimum?: number;
  inclusions: string[];
};

export type Setting = "Indoor" | "Outdoor" | "Indoor and outdoor";

export type Venue = {
  slug: string;
  name: string;
  type: string;
  area: string;
  min: number;
  max: number;
  tagline: string;
  description: string;
  photos: string[];
  setting: Setting;
  features: string[];
  packages: Package[];
};

/** Fictional venues and prices, for the visual prototype only. */
export const venues: Venue[] = [
  {
    slug: "marigold-grand-ballroom",
    setting: "Indoor",
    name: "Marigold Grand Ballroom",
    type: "Hotel ballroom",
    area: "Orchard",
    min: 150,
    max: 500,
    tagline: "Chandeliers, high ceilings and room for everyone",
    description:
      "A pillarless ballroom made for the full banquet: a long processional aisle, warm chandelier light and a ten-metre LED wall for your story.",
    photos: ["ballroom", "banquet", "rings"],
    features: ["Pillarless hall", "LED wall", "Bridal suite", "Valet parking"],
    packages: [
      {
        name: "Classic Lunch",
        basis: "per-person",
        price: 148,
        minimum: 150,
        inclusions: ["8-course lunch", "Free-flow soft drinks", "Floral stage"],
      },
      {
        name: "Signature Dinner",
        basis: "per-person",
        price: 188,
        minimum: 200,
        inclusions: ["8-course dinner", "House pour wine", "One night's stay"],
      },
    ],
  },
  {
    slug: "fern-and-frond-garden",
    setting: "Indoor and outdoor",
    name: "Fern & Frond Garden",
    type: "Garden",
    area: "Dempsey",
    min: 40,
    max: 150,
    tagline: "Vows on the lawn, beneath old rain trees",
    description:
      "A leafy lawn with a glasshouse close by for wet weather. Gold chiavari chairs, a draped arch and fairy lights after dusk.",
    photos: ["aisle", "sign", "long-table"],
    features: ["Wet-weather glasshouse", "Floral arch", "Outside florist welcome"],
    packages: [
      {
        name: "Garden Solemnisation",
        basis: "fixed",
        price: 3800,
        inclusions: ["4-hour lawn hire", "Arch and aisle", "60 chairs"],
      },
      {
        name: "Twilight Buffet",
        basis: "per-person",
        price: 118,
        minimum: 60,
        inclusions: ["Buffet dinner", "Mocktails", "Fairy lights"],
      },
    ],
  },
  {
    slug: "harbour-lantern-terrace",
    setting: "Outdoor",
    name: "Harbour Lantern Terrace",
    type: "Waterfront",
    area: "Marina Bay",
    min: 30,
    max: 120,
    tagline: "Blue-hour celebrations beside the water",
    description:
      "An open terrace with a reflecting pool and lantern light. Best from golden hour, when the skyline begins to glow.",
    photos: ["poolside-dusk", "dinner", "bouquet"],
    features: ["Poolside terrace", "Sound system", "Sunset timing"],
    packages: [
      {
        name: "Sunset Canapés",
        basis: "per-person",
        price: 135,
        minimum: 50,
        inclusions: ["Passed canapés", "Two-hour free-flow", "Sound system"],
      },
      {
        name: "Exclusive Evening",
        basis: "fixed",
        price: 12800,
        inclusions: ["Sole use 6pm to 11pm", "Dinner for up to 80", "Lantern styling"],
      },
    ],
  },
  {
    slug: "saffron-shophouse",
    setting: "Indoor and outdoor",
    name: "The Saffron Shophouse",
    type: "Heritage",
    area: "Joo Chiat",
    min: 20,
    max: 80,
    tagline: "An intimate courtyard with a story",
    description:
      "A restored shophouse with an airwell courtyard, long shared tables and a quiet room for the tea ceremony.",
    photos: ["long-table", "dinner", "rings"],
    features: ["Tea ceremony room", "Airwell courtyard", "Whole-house hire"],
    packages: [
      {
        name: "Tea Ceremony Lunch",
        basis: "per-person",
        price: 98,
        minimum: 30,
        inclusions: ["Family-style lunch", "Tea ceremony set-up"],
      },
      { name: "Whole House", basis: "on-request", inclusions: ["Quoted after a site visit"] },
    ],
  },
  {
    slug: "olive-table",
    setting: "Indoor",
    name: "Olive Table",
    type: "Restaurant",
    area: "Tiong Bahru",
    min: 20,
    max: 70,
    tagline: "For couples who care most about the food",
    description:
      "A warm neighbourhood dining room where the chef plans the menu with you. Small guest lists feel right at home.",
    photos: ["restaurant", "dinner", "banquet"],
    features: ["Chef-led menu", "Private dining room", "Wine pairing"],
    packages: [
      {
        name: "Long Table Dinner",
        basis: "per-person",
        price: 128,
        minimum: 20,
        inclusions: ["5-course dinner", "Welcome drink", "Menu cards"],
      },
      {
        name: "Weekend Buyout",
        basis: "fixed",
        price: 6500,
        inclusions: ["Venue and food credit", "Up to 50 guests"],
      },
    ],
  },
  {
    slug: "celadon-hall",
    setting: "Indoor",
    name: "Celadon Hall",
    type: "Banquet hall",
    area: "Tanjong Pagar",
    min: 100,
    max: 300,
    tagline: "Timber rafters, draped light, golden evenings",
    description:
      "A standalone hall with exposed timber rafters and flowing drapery, ready for a Chinese banquet or a long evening of dancing.",
    photos: ["barn-hall", "ballroom", "rings"],
    features: ["Dance floor", "Draped ceiling", "Banquet kitchen"],
    packages: [
      {
        name: "Weekday Banquet",
        basis: "per-person",
        price: 108,
        minimum: 100,
        inclusions: ["8-course Chinese banquet", "Chinese tea", "Basic décor"],
      },
      {
        name: "Weekend Banquet",
        basis: "per-person",
        price: 138,
        minimum: 150,
        inclusions: ["8-course Chinese banquet", "Free-flow beer", "Décor"],
      },
    ],
  },
  {
    slug: "kite-hill-pavilion",
    setting: "Indoor and outdoor",
    name: "Kite Hill Pavilion",
    type: "Garden",
    area: "Mount Faber",
    min: 50,
    max: 200,
    tagline: "A glass pavilion among the trees",
    description:
      "A modern hilltop pavilion that opens onto its own lawn. Bring your own caterer and make the space yours.",
    photos: ["pavilion", "lawn-chairs", "sign"],
    features: ["Indoor-outdoor", "Bring your caterer", "Private lawn"],
    packages: [
      {
        name: "Venue Only",
        basis: "fixed",
        price: 5200,
        inclusions: ["Pavilion for 6 hours", "Lawn access"],
      },
      {
        name: "Catered Dinner",
        basis: "on-request",
        minimum: 80,
        inclusions: ["Menu and price on request"],
      },
    ],
  },
  {
    slug: "juniper-bay-resort",
    setting: "Indoor and outdoor",
    name: "Juniper Bay Resort",
    type: "Resort",
    area: "Sentosa",
    min: 60,
    max: 250,
    tagline: "Barefoot vows and an ocean breeze",
    description:
      "A beachfront resort with timber pavilions, a pool deck for cocktails and the shore for your solemnisation.",
    photos: ["resort", "shore", "lawn-chairs"],
    features: ["Beach ceremony", "Pool deck", "Guest rooms"],
    packages: [
      {
        name: "Beach Vows",
        basis: "fixed",
        price: 4500,
        inclusions: ["Beach set-up for 60", "Champagne toast"],
      },
      {
        name: "Ocean Dinner",
        basis: "per-person",
        price: 168,
        minimum: 80,
        inclusions: ["6-course dinner", "Two-night stay"],
      },
    ],
  },
];

export const photo = (name: string) => `/photos/${name}.jpg`;
export const findVenue = (slug: string) => venues.find((v) => v.slug === slug);

export const sgd = (value: number) => `S$${value.toLocaleString("en-SG")}`;

export const priceLabel = (p: Package) =>
  p.price === undefined
    ? "On request"
    : p.basis === "per-person"
      ? `${sgd(p.price)} per guest`
      : `${sgd(p.price)} flat`;

export const fromPerGuest = (v: Venue) => {
  const prices = v.packages.flatMap((p) => (p.basis === "per-person" && p.price ? [p.price] : []));
  return prices.length ? Math.min(...prices) : undefined;
};

/** Rough illustration only: ignores taxes and surcharges. */
export const estimate = (p: Package, guests: number) =>
  p.price === undefined
    ? undefined
    : p.basis === "fixed"
      ? p.price
      : p.price * Math.max(guests, p.minimum ?? 0);
