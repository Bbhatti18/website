import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { MapVisual } from "@/components/MapVisual";
import {
  ADDRESS_LINE,
  EMAIL,
  FACEBOOK_URL,
  HOURS,
  PHONE_DISPLAY,
  PORTAL_URL,
  SECONDARY_PHONES,
  telLink,
} from "@/lib/hostel";
import { JsonLd, breadcrumbLd, lodgingBusinessLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact & Location",
  description:
    "Address, Google Map, phone, WhatsApp, email, and resident portal link for Al Riwaaq Girls Hostel at 6-C Block C-1 Phase 1 Faisal Garden opposite UMT Lahore.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact & Location | Al Riwaaq Girls Hostel",
    description:
      "Address, map, and contact details for Al Riwaaq Girls Hostel in Faisal Garden, Lahore.",
    url: "/contact",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact & Location | Al Riwaaq Girls Hostel",
    description:
      "Address, map, and contact details for Al Riwaaq Girls Hostel in Lahore.",
    images: ["/og-image.png"],
  },
};

export default function ContactPage() {
  return (
    <main id="main">
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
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
              <li aria-current="page">Contact</li>
            </ol>
          </nav>
          <h1>Contact &amp; location</h1>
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
              <h2>Details</h2>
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
                  <dt>Resident Portal</dt>
                  <dd>
                    <a href={PORTAL_URL} target="_blank" rel="noopener noreferrer">
                      resident.alriwaaq.com
                    </a>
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
                  <dd>By arrangement ({HOURS.access})</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="apply__form">
            <h2>Book a visit or ask a question</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
