import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { MapVisual } from "@/components/MapVisual";
import {
  ADDRESS_LINE,
  GOOGLE_RATING,
  HOURS,
  PHONE_DISPLAY,
  PORTAL_URL,
  telLink,
} from "@/lib/hostel";
import { JsonLd, breadcrumbLd, lodgingBusinessLd } from "@/lib/schema";
import { MoonIcon, PinIcon, PortalIcon, ShieldIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Girls Hostel Near UMT Lahore | Faisal Garden",
  description:
    "Looking for a girls hostel near UMT Lahore? Al Riwaaq Girls Hostel sits opposite the campus at 6-C Faisal Garden: supervised, female-only, controlled entry and quiet hours.",
  alternates: { canonical: "/girls-hostel-near-umt" },
  openGraph: {
    title: "Girls Hostel Near UMT Lahore | Al Riwaaq",
    description:
      "Al Riwaaq Girls Hostel opposite UMT Lahore at 6-C Faisal Garden. Supervised female-only residence with controlled entry and resident portal.",
    url: "/girls-hostel-near-umt",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Girls Hostel Near UMT Lahore | Al Riwaaq",
    description:
      "Al Riwaaq Girls Hostel opposite UMT Lahore at 6-C Faisal Garden. Controlled entry, 10 PM quiet hours, and resident portal.",
    images: ["/og-image.png"],
  },
};

const highlights = [
  {
    icon: <PinIcon />,
    title: "Opposite UMT",
    body: "Located at 6-C Block C-1, Phase 1 Faisal Garden, across from UMT.",
  },
  {
    icon: <ShieldIcon />,
    title: "Controlled entry",
    body: `Female-only access (${HOURS.access}) with logged entry/exit and warden supervision.`,
  },
  {
    icon: <MoonIcon />,
    title: "Quiet from 10 PM",
    body: "Calm study atmosphere observed every night.",
  },
  {
    icon: <PortalIcon />,
    title: "Resident portal",
    body: "Digital access for current residents at resident.alriwaaq.com.",
  },
];

export default function NearUmtPage() {
  return (
    <main id="main">
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Girls Hostel Near UMT", path: "/girls-hostel-near-umt" },
          ]),
          lodgingBusinessLd(),
        ]}
      />

      <header className="page-hero page-hero--cine">
        <div className="shell">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-current="page">Girls Hostel Near UMT</li>
            </ol>
          </nav>
          <h1>Girls hostel near UMT Lahore</h1>
          <p className="lead">
            Al Riwaaq Girls Hostel is located opposite UMT at {ADDRESS_LINE}.
            Rated {GOOGLE_RATING.score} across {GOOGLE_RATING.count} Google
            reviews.
          </p>
          <div className="page-hero__ctas">
            <Link className="btn btn--coral" href="#visit">
              Book a Visit
            </Link>
            <a
              className="btn btn--outline"
              href={PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resident Portal
            </a>
            <a className="btn btn--outline" href={telLink()}>
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </header>

      <section className="section" aria-labelledby="why-h">
        <div className="shell">
          <div className="section-head">
            <div className="section-head__copy">
              <span className="eyebrow">Overview</span>
              <h2 id="why-h">Key details</h2>
            </div>
          </div>
          <div className="options-grid options-grid--4">
            {highlights.map((h) => (
              <article className="option-card" key={h.title}>
                <span className="highlight-item__icon">{h.icon}</span>
                <h3>{h.title}</h3>
                <p>{h.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section section--sand"
        id="visit"
        aria-labelledby="visit-h"
      >
        <div className="shell two-col">
          <div>
            <span className="eyebrow">Location</span>
            <h2 id="visit-h">Find us opposite UMT</h2>
            <MapVisual />
            <div className="quiet-links">
              <Link href="/facilities-and-safety">Safety &amp; Facilities</Link>
              <Link href="/admissions">Admissions &amp; FAQ</Link>
              <Link href="/contact">Contact Details</Link>
            </div>
          </div>

          <div className="apply__form">
            <h2>Book a visit</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
