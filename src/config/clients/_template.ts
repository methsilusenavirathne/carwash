import type { ClientConfig, ClientTheme } from "@/types/clientConfig";

/**
 * Copy-ready starter blueprint for new Sri Lankan car wash & detailing demos.
 * NOT registered in `src/config/registry.ts` — copy this file to:
 *   src/config/clients/<dealer-slug>.ts
 * then fill in the dealer's details and register it in `CLIENT_REGISTRY`.
 */

/** Theme Preset A — Dark Obsidian Concrete (ideal for detailing & ceramic studios) */
export const DARK_STUDIO_PRESET: ClientTheme = {
  mode: "dark",
  primary: "#E11D48", // Swap to dealer's brand accent (e.g. #F59E0B amber, #0EA5E9 sky, #10B981 emerald)
  primaryFg: "#FFFFFF",
  bg: "#0A0A0B",
  surface: "#141417",
  textPrimary: "#F8FAFC",
  textMuted: "#A1A1AA",
  border: "#27272A",
  radius: "0.75rem",
};

/** Theme Preset B — Light Printed Workshop Stock (ideal for bright express car washes) */
export const LIGHT_EXPRESS_PRESET: ClientTheme = {
  mode: "light",
  primary: "#1D4ED8", // Ensure >= 4.5:1 contrast with primaryFg
  primaryFg: "#FFFFFF",
  bg: "#F8F9FA",
  surface: "#FFFFFF",
  textPrimary: "#111827",
  textMuted: "#6B7280",
  border: "#E5E7EB",
  radius: "0.75rem",
};

export const dealerTemplateConfig: ClientConfig = {
  // 1. URL slug => visited at /<slug> (lowercase letters, numbers, hyphens only)
  slug: "your-car-wash-slug",

  // 2. Brand identity
  brand: {
    name: "Your Car Wash - Cleaning & Auto Detailing",
    shortName: "Your Car Wash",
    tagline: "Hand washing, cabin cleaning, and paint care on Main Road",
    monogram: "YC",
    established: "Town / Road Name",
    // Optional: drop a local logo in public/clients/<slug>/logo.webp and uncomment:
    // logoUrl: "/clients/your-car-wash-slug/logo.webp",
  },

  // 3. SEO & WhatsApp link preview metadata
  seo: {
    title: "Your Car Wash | Car Wash & Auto Detailing in [Town]",
    description:
      "Hand snow foam washes, cabin vacuuming, interior deep cleaning, and ceramic coating in [Town]. Open daily 8:00 AM – 7:00 PM.",
    keywords: [
      "Your Car Wash",
      "Car Wash [Town]",
      "Auto Detailing Sri Lanka",
    ],
  },

  // 4. Direct hotline, WhatsApp & optional socials
  contact: {
    phoneDisplay: "07X XXX XXXX",
    phoneHref: "+947XXXXXXXX",
    whatsappNumber: "947XXXXXXXX", // International digits only, no '+' or spaces
    // Optional social links (omitting them cleanly hides them in Footer)
    // facebookUrl: "https://facebook.com/yourcarwash",
    // instagramUrl: "https://instagram.com/yourcarwash",
  },

  // 5. Location, opening hours & Google Maps embed
  location: {
    addressLine: "No. 123, Main Road",
    city: "Town / District, Sri Lanka",
    landmark: "Opposite [Landmark] with easy drive-in bay access",
    hoursDisplay: "8:00 AM – 7:00 PM",
    daysDisplay: "Open daily (Mon – Sun)",
    walkInsNote: "Walk-ins welcome",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Colombo+Sri+Lanka",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Colombo+Sri+Lanka&output=embed",
  },

  // 6. Verified Google Rating summary
  rating: {
    score: 4.8,
    reviewCount: 120,
    label: "Google reviews",
    googleReviewsUrl:
      "https://www.google.com/maps/search/?api=1&query=Colombo+Sri+Lanka",
  },

  // 7. Pick DARK_STUDIO_PRESET or LIGHT_EXPRESS_PRESET (or customize hex values inline)
  theme: LIGHT_EXPRESS_PRESET,

  // 8. Feature flags (toggling false cleanly hides both sections and nav/footer links)
  features: {
    enableBookingBuilder: true,
    enableBeforeAfter: true,
    enableGallery: true,
  },

  // 9. Hero section (replace imageUrl with "/clients/<slug>/hero.webp" when local photos are ready)
  hero: {
    eyebrow: "Local wash & detailing bays",
    headline: "Careful hand washes & detailing",
    headlineAccent: "in [Town]",
    subcopy:
      "pH-neutral snow foam, thorough cabin cleaning, and paint protection for cars, SUVs, vans, and bikes.",
    imageUrl:
      "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Clean vehicle bodywork under detailing bay lights",
    stats: [
      { value: "30 min", label: "Express foam wash" },
      { value: "4 sizes", label: "Car, SUV, van & bike" },
      { value: "8 AM–7 PM", label: "Open seven days" },
    ],
  },

  // 10. Vehicle categories
  vehicles: [
    {
      id: "car",
      label: "Car / Sedan",
      shortLabel: "Car",
      examples: "Prius, Aqua, Axio, Civic, Wagon R",
    },
    {
      id: "suv",
      label: "SUV / Crossover",
      shortLabel: "SUV",
      examples: "Vezel, Raize, X-Trail, Prado",
    },
    {
      id: "van",
      label: "Van / Cab",
      shortLabel: "Van / Cab",
      examples: "KDH, Every, Hilux, Double Cab",
    },
    {
      id: "bike",
      label: "Bike",
      shortLabel: "Bike",
      examples: "Scooters, commuters, sports bikes",
    },
  ],

  // 11. Core packages with LKR rates per vehicle size
  packages: [
    {
      id: "express-wash",
      name: "Express Snow Foam Wash",
      category: "washing",
      tagline: "Fast, scratch-safe exterior wash for daily drivers",
      description:
        "High-pressure rinse, pH-neutral snow foam, microfiber hand wash, and air-blade dry.",
      durationMins: 30,
      prices: { car: 1800, suv: 2300, van: 2700, bike: 750 },
      features: [
        "High-pressure pre-rinse & wheel arches",
        "pH-neutral snow foam soak",
        "Two-bucket microfiber hand wash",
        "Alloy wheel & tire scrub",
        "Microfiber towel & air dry",
      ],
    },
    {
      id: "body-and-vacuum",
      name: "Full Body + Vacuum",
      category: "washing",
      tagline: "Complete inside-and-out wash with dashboard UV care",
      description:
        "Exterior foam wash paired with full cabin vacuuming, mat wash, and streak-free glass cleaning.",
      popular: true,
      badge: "Most popular",
      durationMins: 50,
      prices: { car: 2900, suv: 3600, van: 4200, bike: 1200 },
      features: [
        "Everything in Express Snow Foam Wash",
        "Full cabin, seat & boot vacuuming",
        "Rubber mat wash & dry",
        "Matte dashboard UV dressing",
        "Streak-free interior & exterior glass",
      ],
    },
    {
      id: "interior-detail",
      name: "Interior Deep Cleaning",
      category: "detailing",
      tagline: "Seat extraction, carpet wash, and steam sanitizing",
      description:
        "Deep upholstery cleaning, leather feed, roof liner gentle clean, and AC vent steam flush.",
      popular: true,
      badge: "Cabin reset",
      durationMins: 180,
      prices: { car: 12500, suv: 15500, van: 18000, bike: 3500 },
      features: [
        "Seat shampoo extraction or leather feed",
        "Carpet & floor mat stain removal",
        "AC vent steam flush",
        "Includes full exterior foam wash",
      ],
    },
    {
      id: "ceramic-shield",
      name: "1-Year Ceramic Sealant",
      category: "protection",
      tagline: "SiO2 gloss and hydrophobic rain protection",
      description:
        "Clay-bar decon, single-stage gloss polish, and durable SiO2 ceramic sealant.",
      popular: true,
      badge: "Popular shield",
      durationMins: 240,
      prices: { car: 24000, suv: 29000, van: 34000, bike: 8500 },
      features: [
        "Clay-bar & iron decontamination",
        "Single-stage gloss enhancement",
        "SiO2 ceramic sealant application",
        "UV & rain-beading protection",
      ],
    },
  ],

  // 12. Optional add-ons
  addons: [
    {
      id: "hand-wax",
      name: "Hand Carnauba Wax",
      description: "Warm gloss & 6-week UV/rain protection coat",
      price: 2200,
      durationMins: 25,
    },
    {
      id: "engine-bay",
      name: "Engine Bay Wash & Dress",
      description: "Sensor-safe degreasing with non-greasy satin finish",
      price: 2500,
      durationMins: 30,
    },
    {
      id: "headlight-polish",
      name: "Headlight Restoration",
      description: "Clears yellow haze for sharper night visibility (pair)",
      price: 3500,
      durationMins: 35,
    },
    {
      id: "interior-sanitize",
      name: "Interior Steam & Sanitizing",
      description: "Steam-cleans AC vents, upholstery & touchpoints",
      price: 2000,
      durationMins: 20,
    },
  ],

  // 13. Available slot times & form placeholder hints
  timeSlots: [
    "8:30 AM",
    "10:00 AM",
    "11:30 AM",
    "1:30 PM",
    "3:00 PM",
    "4:30 PM",
  ],
  bookingPlaceholders: {
    name: "Your full name",
    plate: "ABC-1234",
  },

  // 14. Before / After showcase (hidden when features.enableBeforeAfter is false)
  beforeAfter: {
    title: "Paint clarity before and after correction",
    subtitle:
      "Drag the divider to compare swirled paintwork against a 2-stage machine polish.",
    beforeImage:
      "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=1400&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1400&q=85",
    beforeLabel: "Before detail",
    afterLabel: "After polish",
    caption: "2-stage paint correction · 4 hrs",
    vehicleLabel: "Sedan bodywork",
  },

  // 15. 6-image studio gallery (hidden when features.enableGallery is false)
  gallery: [
    {
      id: "g1",
      src: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=900&q=80",
      alt: "Snow foam wash covering car exterior",
      title: "pH-neutral snow foam",
      category: "Exterior wash",
    },
    {
      id: "g2",
      src: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80",
      alt: "Machine polishing paintwork",
      title: "Machine paint polish",
      category: "Detailing",
    },
    {
      id: "g3",
      src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      alt: "Glossy coated coupe bodywork",
      title: "Ceramic gloss coat",
      category: "Protection",
    },
    {
      id: "g4",
      src: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80",
      alt: "Detailed exterior reflections",
      title: "Clear-coat inspection",
      category: "Detailing",
    },
    {
      id: "g5",
      src: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80",
      alt: "Clean car cabin interior",
      title: "Cabin & leather care",
      category: "Interior",
    },
    {
      id: "g6",
      src: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=80",
      alt: "Freshly washed alloy wheels",
      title: "Wheel & trim detail",
      category: "Exterior wash",
    },
  ],

  // 16. 4 studio bay highlights
  highlights: [
    {
      id: "ph-neutral",
      icon: "droplets",
      title: "pH-neutral wash chemistry",
      description:
        "No dish soap or harsh wheel acids. Safe for factory clear coats, waxes, and ceramic coatings.",
    },
    {
      id: "trained-detailers",
      icon: "award",
      title: "Separate towel zones",
      description:
        "Color-coded microfibers ensure wheel-arch grit never touches your paint panels.",
    },
    {
      id: "waiting-lounge",
      icon: "coffee",
      title: "Shaded waiting area",
      description:
        "Clean seating right beside the bays while your vehicle is washed and dried.",
    },
    {
      id: "transparent-pricing",
      icon: "tag",
      title: "Published LKR rates",
      description:
        "Clear pricing by vehicle size upfront before work begins.",
    },
  ],

  // 17. Customer reviews (swap with real Google reviews from the dealer's listing)
  reviews: [
    {
      id: "r1",
      author: "Local Driver",
      vehicle: "Honda Vezel",
      rating: 5,
      dateLabel: "2 weeks ago",
      serviceTag: "Full Body + Vacuum",
      comment:
        "Quick, thorough wash with no water spots left on the mirrors or alloys.",
    },
    {
      id: "r2",
      author: "Regular Customer",
      vehicle: "Toyota Prius",
      rating: 5,
      dateLabel: "1 month ago",
      serviceTag: "Interior Deep Cleaning",
      comment:
        "Removed stubborn seat stains and left the cabin smelling fresh with fair pricing.",
    },
  ],
};
