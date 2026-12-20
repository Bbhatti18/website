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
  SITE_URL,
} from "@/lib/hostel";
import type { Faq } from "@/lib/faq";

const sameAs = [FACEBOOK_URL, MAP_URL, PORTAL_URL];
const hasPhone = PHONE_E164.startsWith("+");

/** LodgingBusiness schema for the home, near-UMT, and contact pages. */
export function lodgingBusinessLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Hostel",
    "@id": `${SITE_URL}/#hostel`,
    name: BRAND,
    alternateName: ["Al Riwaaq Hostel", "Al Riwaq Girls Hostel", BRAND_ALT],
    url: SITE_URL,
    slogan: "Safe, study-friendly girls hostel opposite UMT Lahore",
    description:
      "Secure, quiet female-only residence at 6-C Faisal Garden opposite UMT Lahore for university students and working women, with controlled entry, 10 PM quiet hours, backup power, Wi-Fi, and a resident portal.",
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/og-image.png`,
    email: EMAIL,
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
      { "@type": "LocationFeatureSpecification", name: "Digital resident portal", value: true },
      { "@type": "LocationFeatureSpecification", name: "Backup power and Wi-Fi", value: true },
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

/** Renders JSON-LD inline. */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
