import type { ClientConfig } from "@/types/clientConfig";

export const snCarWashConfig: ClientConfig = {
  slug: "sn-car-wash",
  brand: {
    name: "SN Car Wash - Cleaning, Washing and Detailing",
    shortName: "SN Car Wash",
    tagline: "Hand washing, cabin restoration, and paint correction on Kandy Road",
    monogram: "SN",
    established: "Kandy Road, Kadawatha",
    // Drop a local logo in public/clients/sn-car-wash/logo.webp and set logoUrl to swap
  },
  seo: {
    title: "SN Car Wash | Car Wash & Auto Detailing on Kandy Road",
    description:
      "Hand foam washes, interior deep cleaning, paint correction, and ceramic protection at SN Car Wash on Kandy Road. Open daily 8:00 AM – 7:00 PM. Walk-ins welcome or send a priority WhatsApp request.",
    keywords: [
      "SN Car Wash",
      "Car Wash Kandy Road",
      "Auto Detailing Sri Lanka",
      "Interior Cleaning",
      "Ceramic Coating Sri Lanka",
    ],
  },
  contact: {
    phoneDisplay: "074 001 9923",
    phoneHref: "+94740019923",
    whatsappNumber: "94740019923",
  },
  location: {
    addressLine: "Kandy Road",
    city: "Kadawatha / Kandy Road Corridor, Sri Lanka",
    landmark: "Direct main-road access with drive-in wash bays",
    hoursDisplay: "8:00 AM – 7:00 PM",
    daysDisplay: "Open daily (Mon – Sun)",
    walkInsNote: "Walk-ins welcome",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=SN+Car+Wash+Kandy+Road+Sri+Lanka",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Kandy+Road+Kadawatha+Sri+Lanka&output=embed",
  },
  rating: {
    score: 4.7,
    reviewCount: 184,
    label: "Google reviews",
    googleReviewsUrl:
      "https://www.google.com/maps/search/?api=1&query=SN+Car+Wash+Kandy+Road+Sri+Lanka",
  },
  theme: {
    mode: "dark",
    primary: "#E11D48",
    primaryFg: "#FFFFFF",
    bg: "#0A0A0B",
    surface: "#141417",
    textPrimary: "#F8FAFC",
    textMuted: "#A1A1AA",
    border: "#27272A",
    radius: "0.75rem",
  },
  features: {
    enableBookingBuilder: true,
    enableBeforeAfter: true,
    enableGallery: true,
  },
  hero: {
    eyebrow: "Kandy Road wash & detailing bays",
    headline: "Careful hand washes & detailing",
    headlineAccent: "on Kandy Road",
    subcopy:
      "pH-neutral snow foam, thorough cabin cleaning, and machine paint correction for everyday Sri Lankan cars, SUVs, vans, and bikes.",
    // Local drop-in ready: swap with "/clients/sn-car-wash/hero.webp"
    imageUrl:
      "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Dark car bodywork under studio inspection lights after detailing",
    stats: [
      { value: "30 min", label: "Express foam wash" },
      { value: "4 sizes", label: "Car, SUV, van & bike" },
      { value: "8 AM–7 PM", label: "Open seven days" },
    ],
  },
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
      examples: "Vezel, Raize, X-Trail, Prado, Montero",
    },
    {
      id: "van",
      label: "Van / Cab",
      shortLabel: "Van / Cab",
      examples: "KDH, Every, Hilux, L200 Double Cab",
    },
    {
      id: "bike",
      label: "Bike",
      shortLabel: "Bike",
      examples: "Scooters, commuters, sports bikes",
    },
  ],
  packages: [
    // WASHING
    {
      id: "express-body-wash",
      name: "Express Snow Foam Wash",
      category: "washing",
      tagline: "Fast, scratch-safe exterior wash for daily commuters",
      description:
        "High-pressure arch rinse, pH-neutral snow foam pre-wash, two-bucket microfiber hand wash, and air-blade dry.",
      durationMins: 30,
      prices: {
        car: 1800,
        suv: 2300,
        van: 2700,
        bike: 750,
      },
      features: [
        "High-pressure pre-rinse & wheel arches",
        "pH-neutral snow foam soak",
        "Two-bucket microfiber hand wash",
        "Alloy wheel & tire face scrub",
        "Plush towel & air-blower dry",
        "Satin tire dressing",
      ],
    },
    {
      id: "signature-full-wash",
      name: "Signature Body + Vacuum",
      category: "washing",
      tagline: "Complete exterior wash paired with full cabin vacuuming",
      description:
        "Full snow foam wash with cabin and boot vacuuming, mat wash, matte dashboard UV dressing, and streak-free glass cleaning.",
      popular: true,
      badge: "Most popular",
      durationMins: 50,
      prices: {
        car: 2900,
        suv: 3600,
        van: 4200,
        bike: 1200,
      },
      features: [
        "Everything in Express Snow Foam Wash",
        "Full cabin, seat & boot vacuuming",
        "Rubber mat wash & dry",
        "Dashboard & door trim UV matte dress",
        "Streak-free interior & exterior glass",
        "Underbody pressure flush for road mud",
      ],
    },
    {
      id: "premium-wax-wash",
      name: "Wash, Vacuum & Quick Wax",
      category: "washing",
      tagline: "Full inside-out wash finished with carnauba rain protection",
      description:
        "Signature wash plus a hand-applied carnauba spray sealant that adds gloss depth and shields clear coat from sun and rain.",
      durationMins: 75,
      prices: {
        car: 4800,
        suv: 5800,
        van: 6600,
        bike: 1900,
      },
      features: [
        "Everything in Signature Body + Vacuum",
        "Carnauba & SiO2 spray sealant coat",
        "Tar & bug splatter spot removal",
        "Door jambs & fuel cap deep clean",
        "Exterior black trim conditioning",
        "Hydrophobic rain beading finish",
      ],
    },
    // DETAILING
    {
      id: "interior-deep-detail",
      name: "Interior Deep Restoration",
      category: "detailing",
      tagline: "Hot-water extraction and steam sanitizing for tired cabins",
      description:
        "Steam sanitization, fabric seat extraction or pH-balanced leather conditioning, plus roof liner and AC vent cleaning.",
      popular: true,
      badge: "Cabin reset",
      durationMins: 180,
      prices: {
        car: 12500,
        suv: 15500,
        van: 18000,
        bike: 3500,
      },
      features: [
        "Seat shampoo extraction or leather feed",
        "Carpet & floor mat stain extraction",
        "Roof liner gentle dry-foam clean",
        "AC vent steam flush & odor neutralizer",
        "Switches, console & cupholders brushed",
        "Includes full exterior snow foam wash",
      ],
    },
    {
      id: "cut-and-polish",
      name: "2-Stage Cut & Gloss Polish",
      category: "detailing",
      tagline: "Remove swirl marks, oxidation, and highway paint haze",
      description:
        "Clay-bar decontamination followed by machine compounding and refining polish to restore paint clarity and gloss.",
      durationMins: 240,
      prices: {
        car: 16500,
        suv: 20500,
        van: 24000,
        bike: 5500,
      },
      features: [
        "Full wash & iron/clay decontamination",
        "Stage 1 machine compound for swirls",
        "Stage 2 high-gloss finishing polish",
        "Headlight clarity quick-buff",
        "Carnauba wax seal for UV protection",
        "Interior vacuum & glass polish included",
      ],
    },
    {
      id: "full-showroom-detail",
      name: "Full Interior & Exterior Detail",
      category: "detailing",
      tagline: "Full inside-out turnaround for resale prep or annual care",
      description:
        "Combines Interior Deep Restoration, 2-Stage Cut & Gloss Polish, and safe Engine Bay Dressing in one scheduled bay visit.",
      durationMins: 360,
      prices: {
        car: 26500,
        suv: 32500,
        van: 38000,
        bike: 7800,
      },
      features: [
        "Complete Interior Deep Restoration",
        "2-Stage Cut & Gloss Machine Polish",
        "Sensor-safe engine bay degrease & dress",
        "Wheel barrel & brake caliper clean",
        "Glass water-spot removal & rain coat",
        "6-month polymer paint sealant coat",
      ],
    },
    // PROTECTION
    {
      id: "ceramic-sealant-1yr",
      name: "1-Year Ceramic Sealant Shield",
      category: "protection",
      tagline: "Entry SiO2 sealant for easier weekly washes",
      description:
        "Decontamination wash, single-stage gloss enhancement, and durable SiO2 ceramic sealant built for local heat and monsoon rain.",
      durationMins: 240,
      prices: {
        car: 24000,
        suv: 29000,
        van: 34000,
        bike: 8500,
      },
      features: [
        "Clay-bar & chemical iron decon",
        "Single-stage machine gloss enhancement",
        "True SiO2 ceramic sealant application",
        "Strong water & road-film beading",
        "UV fade & bird-dropping resistance",
        "Complimentary first maintenance check",
      ],
    },
    {
      id: "ceramic-9h-3yr",
      name: "9H Pro Ceramic Coating (3-Yr)",
      category: "protection",
      tagline: "Dual-layer indoor-cured 9H protection and deep clarity",
      description:
        "Multi-stage paint correction topped with dual-layer 9H ceramic coating cured indoors for long-term chemical and UV durability.",
      popular: true,
      badge: "3-year warranty",
      durationMins: 480,
      prices: {
        car: 58000,
        suv: 69000,
        van: 79000,
        bike: 18500,
      },
      features: [
        "2-stage paint correction before coating",
        "Dual-layer 9H ceramic coating on paint",
        "Exterior trim & headlight ceramic coat",
        "Front windshield rain-repellent coat",
        "Interior vacuum & dash/leather care",
        "Aftercare wash guide & warranty card",
      ],
    },
    {
      id: "underbody-anti-rust",
      name: "Underbody Wash & Wax Guard",
      category: "protection",
      tagline: "Flush mud and shield chassis panels from moisture",
      description:
        "Elevated high-pressure under-chassis degreasing and mud flush followed by anti-corrosion treatment on exposed panels.",
      durationMins: 120,
      prices: {
        car: 9500,
        suv: 12500,
        van: 14500,
        bike: 3200,
      },
      features: [
        "Elevated underbody high-pressure flush",
        "Wheel well degreasing & tar removal",
        "Air blow-dry prior to treatment",
        "Protective anti-rust chassis coat",
        "Includes Express Snow Foam Wash",
      ],
    },
  ],
  addons: [
    {
      id: "hand-wax",
      name: "Hand Carnauba Wax",
      description: "Warm gloss & 6-week UV/rain protection coat",
      price: 2200,
      durationMins: 25,
      popular: true,
    },
    {
      id: "engine-bay",
      name: "Engine Bay Wash & Dress",
      description: "Sensor-safe degreasing with non-greasy satin finish",
      price: 2500,
      durationMins: 30,
      popular: true,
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
    {
      id: "water-spot-glass",
      name: "Windshield Water-Spot Removal",
      description: "Removes baked hard-water marks for clear rain vision",
      price: 3000,
      durationMins: 30,
    },
    {
      id: "tar-bug-removal",
      name: "Tar & Tree Sap Decon",
      description: "Safe solvent removal on lower sills & front bumper",
      price: 1500,
      durationMins: 15,
    },
  ],
  timeSlots: [
    "8:30 AM",
    "9:30 AM",
    "11:00 AM",
    "1:00 PM",
    "2:30 PM",
    "4:00 PM",
    "5:30 PM",
  ],
  bookingPlaceholders: {
    name: "Kasun Perera",
    plate: "CAB-4582",
  },
  beforeAfter: {
    title: "Paint clarity before and after correction",
    subtitle:
      "Drag the divider to compare swirled, oxidized daily-driver paintwork against our 2-stage machine polish and ceramic sealant.",
    beforeImage:
      "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=1400&q=80",
    afterImage:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1400&q=85",
    beforeLabel: "Before detail",
    afterLabel: "After polish",
    caption: "2-stage paint correction + SiO2 sealant · 4 hrs",
    vehicleLabel: "Metallic black sedan",
  },
  gallery: [
    {
      id: "g1",
      src: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=900&q=80",
      alt: "Thick snow foam wash covering car bodywork",
      title: "pH-neutral snow foam",
      category: "Exterior wash",
    },
    {
      id: "g2",
      src: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80",
      alt: "Machine rotary polishing car paintwork under studio lights",
      title: "2-stage machine polish",
      category: "Detailing",
    },
    {
      id: "g3",
      src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      alt: "Mirror-like ceramic coated dark sports coupe",
      title: "9H ceramic coating",
      category: "Protection",
    },
    {
      id: "g4",
      src: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80",
      alt: "Detailed exterior finish with clear paint reflections",
      title: "Clear-coat inspection",
      category: "Detailing",
    },
    {
      id: "g5",
      src: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80",
      alt: "Clean leather car interior cabin and steering wheel",
      title: "Leather & cabin care",
      category: "Interior",
    },
    {
      id: "g6",
      src: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=80",
      alt: "Freshly washed performance car with clean alloy wheels",
      title: "Wheel & trim detail",
      category: "Exterior wash",
    },
  ],
  highlights: [
    {
      id: "ph-neutral",
      icon: "droplets",
      title: "pH-neutral wash chemistry",
      description:
        "No dish soap or harsh wheel acids. Safe for factory clear coats, wax layers, ceramic coatings, and chrome trim.",
    },
    {
      id: "trained-detailers",
      icon: "award",
      title: "Separate towel zones",
      description:
        "Dedicated wash technicians using color-coded microfibers so wheel-arch grit never touches your paint panels.",
    },
    {
      id: "waiting-lounge",
      icon: "coffee",
      title: "Shaded waiting lounge",
      description:
        "Clean seating right beside the bays so you can keep an eye on your vehicle during an express wash or vacuum.",
    },
    {
      id: "transparent-pricing",
      icon: "tag",
      title: "Published LKR rates",
      description:
        "Clear pricing by vehicle size before we start. Confirm your package and add-ons on WhatsApp with no surprise extras.",
    },
  ],
  reviews: [
    {
      id: "r1",
      author: "Kasun Perera",
      vehicle: "Honda Vezel RS",
      rating: 5,
      dateLabel: "2 weeks ago",
      serviceTag: "Signature Body + Vacuum",
      comment:
        "Best wash along Kandy Road. They took their time on the wheel arches and interior console without rushing, and left zero water streaks on the mirrors.",
    },
    {
      id: "r2",
      author: "Dilshan Fernando",
      vehicle: "Toyota Prius",
      rating: 5,
      dateLabel: "1 month ago",
      serviceTag: "Interior Deep Restoration",
      comment:
        "My beige fabric seats had coffee stains for months — SN Car Wash got them looking close to factory again. Polite staff and fair pricing.",
    },
    {
      id: "r3",
      author: "Nadeesha Jayawardena",
      vehicle: "Suzuki Wagon R",
      rating: 5,
      dateLabel: "3 weeks ago",
      serviceTag: "Wash, Vacuum & Quick Wax",
      comment:
        "Messaged them on WhatsApp at 10 AM and drove straight into a bay at 11 AM with no waiting. The paint still beaded cleanly after the afternoon rain.",
    },
    {
      id: "r4",
      author: "Chathura Bandara",
      vehicle: "Toyota Hilux Cab",
      rating: 4,
      dateLabel: "1 month ago",
      serviceTag: "Underbody Wash & Express",
      comment:
        "Thorough high-pressure flush after an upcountry trip — cleared all the red mud under the chassis. Shaded waiting area and an organized crew.",
    },
  ],
};
