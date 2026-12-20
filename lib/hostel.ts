/**
 * Single source of truth for Al Riwaaq Girls Hostel's verified details.
 */

export const SITE_URL = "https://alriwaaq.com";

export const ADDRESS = {
  street: "6-C, Block C-1, Phase 1 Faisal Garden (Opp. UMT)",
  locality: "Faisal Garden, Lahore",
  region: "Punjab",
  postalCode: "54000",
  country: "PK",
} as const;

export const CITY = "Lahore";
export const NEIGHBORHOOD = "Faisal Garden, Lahore";
export const ADDRESS_LINE = `${ADDRESS.street}, ${ADDRESS.locality}, ${ADDRESS.postalCode}, Pakistan`;

/** Primary contact from Google Maps & Facebook listing. */
export const PHONE_DISPLAY = "+92 310 1212000";
export const PHONE_E164 = "+923101212000";
export const WHATSAPP_E164 = "+923101212000";
export const SECONDARY_PHONES = ["0333-4242870", "0331-7935000"] as const;

export const EMAIL = "universitygirlshostel@gmail.com";

export const FACEBOOK_URL = "https://www.facebook.com/unigirlshostel/";
export const MAP_URL =
  "https://www.google.com/maps/place/University+Girls+Hostel/@31.4528556,74.2930512,17z/data=!3m1!4b1!4m6!3m5!1s0x39190143997567e5:0x5da290661a86ac34!8m2!3d31.4528556!4d74.2930512!16s%2Fg%2F11bzsdl3m0";

/** Google Maps embed iframe src for 31.4528556, 74.2930512. */
export const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=6-C%20Faisal%20Garden%20Lahore&t=&z=17&ie=UTF8&iwloc=B&output=embed";

export const GEO = {
  latitude: 31.4528556,
  longitude: 74.2930512,
} as const;

export const GOOGLE_RATING = {
  score: "4.5",
  count: 102,
} as const;

/** Set external resident portal login URL once deployed, or keep #portal anchor. */
export const PORTAL_URL = "/#portal";

export const BRAND = "Al Riwaaq Girls Hostel";
/** Urdu-script brand name, used in the structured data. */
export const BRAND_ALT = "الرواق گرلز ہاسٹل";
export const PRICE_RANGE = "PKR 13,000 - PKR 28,000";

export const HOURS = {
  access: "8:00 AM – 10:00 PM",
  quiet: "10:00 PM",
} as const;

export type RoomTier = {
  slug: string;
  name: string;
  shortName: string;
  badge: string;
  priceFrom: number;
  priceTo?: number;
  priceNote: string;
  popular?: boolean;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
};

export const ROOM_TIERS: RoomTier[] = [
  {
    slug: "shared",
    name: "Shared Rooms",
    shortName: "Shared 3–5 Bed",
    badge: "Best Value",
    priceFrom: 13000,
    priceTo: 14000,
    priceNote: "Starting from PKR 13,000 – 14,000 / month",
    description:
      "Spacious rooms with wardrobes and study focus for students who want economical monthly rent without compromising safety.",
    features: [
      "3–5 sharing",
      "AC / cooler options",
      "Attached or shared bath",
      "Wardrobes & storage",
    ],
    image: "/images/real/room-wardrobe-2024.jpg",
    imageAlt:
      "Real room photo at Al Riwaaq Girls Hostel showing beds, tiled flooring, mirror and wooden wardrobe",
  },
  {
    slug: "two-sharing",
    name: "2-Sharing Rooms",
    shortName: "2-Sharing",
    badge: "Most Popular",
    priceFrom: 15000,
    priceTo: 17000,
    priceNote: "PKR 15,000 – 17,000 / month",
    popular: true,
    description:
      "Our most popular tier opposite UMT: one roommate, generous tiled or carpeted floor space, and attached washroom options.",
    features: [
      "2 sharing",
      "AC & non-AC options",
      "Attached washrooms",
      "Wardrobes & mirror",
    ],
    image: "/images/real/room-bath-2024.jpg",
    imageAlt:
      "Real photo of a two-sharing room at Al Riwaaq Girls Hostel with open door to an attached tiled washroom",
  },
  {
    slug: "single",
    name: "Single Economy",
    shortName: "Single Private",
    badge: "Full Privacy",
    priceFrom: 28000,
    priceNote: "PKR 28,000 / month",
    description:
      "A private one-bed room with split AC and attached bathroom, ideal for final-year university students or working women.",
    features: [
      "Private 1 bed",
      "Split AC fitted",
      "Attached washroom",
      "Maximum privacy",
    ],
    image: "/images/real/single-room.jpg",
    imageAlt:
      "Real photo of a single private room at Al Riwaaq Girls Hostel with split AC unit, bed, curtains and mirror",
  },
];

export type GalleryPhoto = {
  src: string;
  alt: string;
  tag: string;
  title: string;
};

export const PROPERTY_GALLERY: GalleryPhoto[] = [
  {
    src: "/images/real/exterior.jpg",
    alt: "Al Riwaaq Girls Hostel three-story cream building exterior at 6-C Faisal Garden opposite UMT Lahore",
    tag: "EXTERIOR",
    title: "6-C Faisal Garden Building",
  },
  {
    src: "/images/real/twin-room.jpg",
    alt: "Real carpeted two-seater room with two dark wood single beds at Al Riwaaq Girls Hostel",
    tag: "2-SHARING",
    title: "Carpeted Twin Suite",
  },
  {
    src: "/images/real/lounge.jpg",
    alt: "Real indoor common sitting lounge with sofas and coffee table at Al Riwaaq Girls Hostel",
    tag: "COMMON AREA",
    title: "Residents' Sofa Lounge",
  },
  {
    src: "/images/real/kitchen.jpg",
    alt: "Real kitchen and pantry with wooden cabinets and refrigerator at Al Riwaaq Girls Hostel",
    tag: "PANTRY",
    title: "Kitchen & Pantry",
  },
];

export const SECURITY_DEPOSIT =
  "Equal to one month's rent, refundable with a standard 30-day prior vacating notice and clearance.";

export const NAV_LINKS = [
  { href: "/rooms", label: "Rooms & Pricing" },
  { href: "/facilities-and-safety", label: "Safety & Facilities" },
  { href: "/#portal", label: "Resident Portal" },
  { href: "/admissions#rules", label: "Rules & FAQ" },
  { href: "/contact", label: "Location" },
] as const;

/** Verified campus and academy proximity from signage, Google Maps and Facebook. */
export const CAMPUSES = [
  {
    name: "UMT (University of Management & Technology)",
    commute: "Opposite Faisal Garden",
  },
  {
    name: "KIPS Academy (Johar Town)",
    commute: "Nearby corridor",
  },
  {
    name: "Unique, Al-hamd & Star Academies",
    commute: "Nearby corridor",
  },
  {
    name: "University of Education (Township / Johar)",
    commute: "Nearby campus zone",
  },
];

export const NEARBY = [
  { name: "Address", detail: "6-C, Block C-1, Phase 1 Faisal Garden, Lahore 54000" },
  { name: "On-site facilities", detail: "3-time mess, tuck shop, 24/7 backup generator & Wi-Fi" },
  { name: "Reviews", detail: "4.5 / 5 rating across 102 Google Maps reviews" },
];

export function waLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_E164.replace(/[^0-9]/g, "")}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function telLink(): string {
  return `tel:${PHONE_E164.replace(/[^0-9+]/g, "")}`;
}
