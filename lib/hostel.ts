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

export const PORTAL_URL = "https://resident.alriwaaq.com";

export const BRAND = "Al Riwaaq Girls Hostel";
/** Urdu-script brand name, used in the structured data. */
export const BRAND_ALT = "الرواق گرلز ہاسٹل";

export const HOURS = {
  access: "8:00 AM – 10:00 PM",
  quiet: "10:00 PM",
} as const;

export const NAV_LINKS = [
  { href: "/facilities-and-safety", label: "Safety & Facilities" },
  { href: PORTAL_URL, label: "Resident Portal", external: true },
  { href: "/admissions#rules", label: "Rules & FAQ" },
  { href: "/contact", label: "Location" },
] as const;

export function waLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_E164.replace(/[^0-9]/g, "")}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function telLink(): string {
  return `tel:${PHONE_E164.replace(/[^0-9+]/g, "")}`;
}
