export type VehicleType = "car" | "suv" | "van" | "bike";

export type ServiceCategory = "washing" | "detailing" | "protection";

export type HighlightIconName =
  | "droplets"
  | "award"
  | "coffee"
  | "tag"
  | "shield"
  | "clock"
  | "sparkles";

export interface VehicleOption {
  id: VehicleType;
  label: string;
  shortLabel: string;
  examples: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  category: ServiceCategory;
  tagline: string;
  description: string;
  popular?: boolean;
  badge?: string;
  durationMins: number;
  prices: Record<VehicleType, number>;
  features: string[];
}

export interface ServiceAddon {
  id: string;
  name: string;
  description: string;
  price: number;
  durationMins: number;
  popular?: boolean;
}

export interface ClientTheme {
  mode: "dark" | "light";
  primary: string;
  primaryFg: string;
  bg: string;
  surface: string;
  textPrimary: string;
  textMuted: string;
  border: string;
  radius: string;
}

export interface ClientFeatures {
  enableBookingBuilder: boolean;
  enableBeforeAfter: boolean;
  enableGallery: boolean;
}

export interface BeforeAfterShowcase {
  title: string;
  subtitle: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  caption: string;
  vehicleLabel: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
}

export interface HighlightItem {
  id: string;
  icon: HighlightIconName;
  title: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  vehicle: string;
  rating: number;
  dateLabel: string;
  comment: string;
  serviceTag: string;
}

export interface ClientConfig {
  slug: string;
  brand: {
    name: string;
    shortName: string;
    tagline: string;
    logoUrl?: string;
    monogram: string;
    established?: string;
  };
  seo: {
    title: string;
    description: string;
    keywords?: string[];
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string; // International format without '+' e.g. 94740019923
    email?: string;
    instagramUrl?: string;
    facebookUrl?: string;
  };
  location: {
    addressLine: string;
    city: string;
    landmark?: string;
    hoursDisplay: string;
    daysDisplay: string;
    walkInsNote: string;
    googleMapsUrl: string;
    googleMapsEmbedUrl: string;
  };
  rating: {
    score: number;
    reviewCount: number;
    label: string;
    googleReviewsUrl?: string;
  };
  theme: ClientTheme;
  features: ClientFeatures;
  hero: {
    eyebrow?: string;
    headline: string;
    headlineAccent: string;
    subcopy: string;
    imageUrl: string;
    imageAlt: string;
    stats: Array<{
      value: string;
      label: string;
    }>;
  };
  vehicles: VehicleOption[];
  packages: ServicePackage[];
  addons: ServiceAddon[];
  timeSlots: string[];
  bookingPlaceholders?: {
    name?: string;
    plate?: string;
  };
  beforeAfter: BeforeAfterShowcase;
  gallery: GalleryItem[];
  highlights: HighlightItem[];
  reviews: ReviewItem[];
}
