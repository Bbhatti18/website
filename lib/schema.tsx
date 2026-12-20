import {
  ADDRESS,
  BRAND,
  BRAND_ALT,
  EMAIL,
  FACEBOOK_URL,
  GEO,
  GOOGLE_RATING,
  MAP_URL,
  PHONE_E164,
  PORTAL_URL,
  PRICE_RANGE,
  SITE_URL,
} from "@/lib/hostel";
import type { Faq } from "@/lib/faq";

const sameAs = [
  FACEBOOK_URL,
  MAP_URL,
  ...(PORTAL_URL.startsWith("http") ? [PORTAL_URL] : []),
];
const hasPhone = PHONE_E164.startsWith("+");

/** LodgingBusiness schema for the home and contact pages. */
export function lodgingBusinessLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Hostel",
    "@id": `${SITE_URL}/#hostel`,
    name: BRAND,
    // The spellings people actually type into Google.
    alternateName: ["Al Riwaaq Hostel", "Al Riwaq Girls Hostel", "الرواق"],
    url: SITE_URL,
    slogan: "Safe, study-friendly girls hostel opposite UMT Lahore",
    description:
      "Secure, well-managed girls hostel at 6-C Faisal Garden opposite UMT Lahore for female university students and working women, with AC and attached-bath rooms, controlled entry, 10 PM quiet hours and a transparent digital resident portal.",
    image: [
      `${SITE_URL}/images/real/exterior.jpg`,
      `${SITE_URL}/images/real/room-bath-2024.jpg`,
      `${SITE_URL}/images/real/single-room.jpg`,
    ],
    email: EMAIL,
    priceRange: PRICE_RANGE,
    currenciesAccepted: "PKR",
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.locality,
      addressRegion: ADDRESS.region,
      postalCode: ADDRESS.postalCode,
      addressCountry: ADDRESS.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: GEO.latitude,
      longitude: GEO.longitude,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: GOOGLE_RATING.score,
      reviewCount: String(GOOGLE_RATING.count),
    },
    ...(hasPhone ? { telephone: PHONE_E164.replace(/\s+/g, " ") } : {}),
    sameAs,
    knowsLanguage: ["en", "ur"],
    audience: {
      "@type": "Audience",
      audienceType: "Female university students and working women",
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Female-only premises with controlled access (8:00 AM – 10:00 PM)", value: true },
      { "@type": "LocationFeatureSpecification", name: "Entry and exit register", value: true },
      { "@type": "LocationFeatureSpecification", name: "Quiet study hours from 10:00 PM", value: true },
      { "@type": "LocationFeatureSpecification", name: "Warden and management supervision", value: true },
      { "@type": "LocationFeatureSpecification", name: "Air conditioning in selected rooms", value: true },
      { "@type": "LocationFeatureSpecification", name: "Attached bathroom options", value: true },
      { "@type": "LocationFeatureSpecification", name: "Digital resident portal with itemized bills and PDF receipts", value: true },
      { "@type": "LocationFeatureSpecification", name: "24/7 backup generator & Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Maintenance request system", value: true },
    ],
  };
}

/** FAQPage schema, generated from the same list the accordion renders. */
export function faqPageLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** BreadcrumbList for inner pages. */
export function breadcrumbLd(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  };
}

export function priceSpecLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Hostel accommodation – Al Riwaaq Girls Hostel Lahore",
    description:
      "Monthly room accommodation for female students and working women near UMT Lahore: shared (3–5), 2-sharing and single private rooms.",
    brand: { "@type": "Brand", name: BRAND },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "PKR",
      lowPrice: "13000",
      highPrice: "28000",
      offerCount: "3",
      availability: "https://schema.org/InStock",
      seller: { "@id": `${SITE_URL}/#hostel` },
    },
  };
}

/** Renders JSON-LD inline. */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
