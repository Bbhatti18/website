import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { MapVisual } from "@/components/MapVisual";
import {
  ADDRESS_LINE,
  CAMPUSES,
  EMAIL,
  FACEBOOK_URL,
  HOURS,
  NEARBY,
  PHONE_DISPLAY,
  SECONDARY_PHONES,
  telLink,
} from "@/lib/hostel";
import { JsonLd, breadcrumbLd, lodgingBusinessLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Location & Contact | Al Riwaaq Girls Hostel Lahore",
  description:
    "Find Al Riwaaq Girls Hostel at 6-C Block C-1 Phase 1 Faisal Garden opposite UMT Lahore: Google Map, phone, WhatsApp and email to book a visit.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Location & Contact | Al Riwaaq Girls Hostel Lahore",
    description:
      "Address, map, nearby campuses and contact details for Al Riwaaq Girls Hostel in Faisal Garden, Lahore.",
    url: "/contact",
    type: "website",
    images: ["/og-default.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Location & Contact | Al Riwaaq Girls Hostel Lahore",
    description:
      "Address, map, nearby campuses and contact details for Al Riwaaq Girls Hostel in Lahore.",
    images: ["/og-default.svg"],
  },
};

export default function ContactPage() {
  return (
    <main id="main">
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Location & Contact", path: "/contact" },
          ]),
          lodgingBusinessLd(),
        ]}
      />

      <header className="page-hero">
        <div className="shell">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-current="page">Location &amp; Contact</li>
            </ol>
          </nav>
          <h1>Location &amp; contact: Al Riwaaq Girls Hostel, Faisal Garden</h1>
          <p className="lead">{ADDRESS_LINE}</p>
        </div>
      </header>

      <section className="section" aria-labelledby="map-h">
        <div className="shell contact-grid">
          <div>
            <h2 id="map-h" className="sr-only">
              Map &amp; contact details
            </h2>
            <MapVisual />

            <div className="contact-nap card">
              <h2>Contact details</h2>
              <dl>
                <div>
                  <dt>Address</dt>
                  <dd>{ADDRESS_LINE}</dd>
                </div>
                <div>
                  <dt>Phone / WhatsApp</dt>
                  <dd>
                    <a href={telLink()}>{PHONE_DISPLAY}</a> &middot;{" "}
                    {SECONDARY_PHONES.join(" / ")}
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  </dd>
                </div>
                <div>
                  <dt>Facebook</dt>
                  <dd>
                    <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
                      facebook.com/unigirlshostel
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Visiting Hours</dt>
                  <dd>By prior arrangement ({HOURS.access})</dd>
                </div>
              </dl>
            </div>
          </div>

          <div>
            <span className="eyebrow">Nearby Campuses</span>
            <h2>Opposite UMT &amp; nearby institutes</h2>
            <ul className="campus-list">
              {CAMPUSES.map((c) => (
                <li key={c.name}>
                  <span>{c.name}</span>
                  <span className="badge badge--teal">{c.commute}</span>
                </li>
              ))}
            </ul>
            <ul className="nearby-list">
              {NEARBY.map((n) => (
                <li key={n.name}>
                  <strong>{n.name}:</strong> {n.detail}
                </li>
              ))}
            </ul>

            <div className="apply__form" style={{ marginTop: "1.4rem" }}>
              <h2>Book a visit or ask a question</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
