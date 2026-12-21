import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { FAQ } from "@/components/FAQ";
import { MapVisual } from "@/components/MapVisual";
import {
  ADDRESS_LINE,
  GOOGLE_RATING,
  HOURS,
  PHONE_DISPLAY,
  PORTAL_URL,
  telLink,
} from "@/lib/hostel";
import {
  JsonLd,
  breadcrumbLd,
  faqPageLd,
  lodgingBusinessLd,
} from "@/lib/schema";
import type { Faq } from "@/lib/faq";
import { MoonIcon, PinIcon, PortalIcon, ShieldIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Girls Hostel Near UMT Lahore",
  description:
    "Al Riwaaq Girls Hostel sits opposite UMT Lahore at 6-C Faisal Garden: female-only, controlled entry (8 AM–10 PM), 10 PM quiet hours and resident portal.",
  alternates: { canonical: "/girls-hostel-near-umt" },
  openGraph: {
    title: "Girls Hostel Near UMT Lahore | Al Riwaaq Girls Hostel",
    description:
      "Al Riwaaq Girls Hostel sits opposite UMT Lahore at 6-C Faisal Garden: supervised female-only residence with controlled entry, quiet hours, and resident portal.",
    url: "/girls-hostel-near-umt",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Girls Hostel Near UMT Lahore | Al Riwaaq Girls Hostel",
    description:
      "Al Riwaaq Girls Hostel opposite UMT Lahore at 6-C Faisal Garden: controlled entry, 10 PM quiet hours, and resident portal.",
    images: ["/og-image.png"],
  },
};

const highlights = [
  {
    icon: <PinIcon />,
    title: "Opposite UMT",
    body: "Located at 6-C Block C-1, Phase 1 Faisal Garden, across from UMT Lahore.",
  },
  {
    icon: <ShieldIcon />,
    title: "Controlled entry",
    body: `Female-only access (${HOURS.access}) with logged entry/exit and warden supervision.`,
  },
  {
    icon: <MoonIcon />,
    title: "Quiet from 10 PM",
    body: "Calm study atmosphere observed every night for students and working women.",
  },
  {
    icon: <PortalIcon />,
    title: "Resident portal",
    body: "Notices, itemized records, PDF receipts, and maintenance at resident.alriwaaq.com.",
  },
];

const nearbyInstitutes = [
  {
    name: "UMT (University of Management & Technology)",
    note: "Opposite Faisal Garden",
  },
  {
    name: "KIPS Academy (Johar Town)",
    note: "Nearby corridor",
  },
  {
    name: "Unique, Al-hamd & Star Academies",
    note: "Nearby corridor",
  },
  {
    name: "University of Education (Township / Johar)",
    note: "Nearby campus zone",
  },
];

const UMT_FAQS: Faq[] = [
  {
    q: "Where is Al Riwaaq Girls Hostel located relative to UMT Lahore?",
    a: `The hostel is at ${ADDRESS_LINE}, directly opposite UMT Lahore in Phase 1 Faisal Garden.`,
  },
  {
    q: "What are the entry timings and quiet hours for UMT students?",
    a: `Controlled female-only access runs ${HOURS.access} daily with a logged entry and exit register. Quiet study hours begin at ${HOURS.quiet} each night, and late academic or work entry is arranged in advance with management.`,
  },
  {
    q: "Which documents are needed for admission?",
    a: "Bring your CNIC or B-Form, a recent passport-size photograph, your university or college enrolment letter (or job letter/employee card for working women), and guardian contact details.",
  },
  {
    q: "How do students or parents arrange a visit before joining?",
    a: `Use the Book a Visit form on this page or call ${PHONE_DISPLAY}. Family and parent visits are arranged during ${HOURS.access} visiting hours.`,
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
          faqPageLd(UMT_FAQS),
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
            Al Riwaaq Girls Hostel sits opposite UMT at {ADDRESS_LINE}. Rated{" "}
            {GOOGLE_RATING.score} across {GOOGLE_RATING.count} Google reviews,
            it serves female university students and working women seeking a
            quiet, supervised stay in Faisal Garden.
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
              <h2 id="why-h">Key details for UMT students &amp; parents</h2>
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

      <section className="section section--sand" aria-labelledby="area-h">
        <div className="shell two-col">
          <div>
            <span className="eyebrow">Around Faisal Garden</span>
            <h2 id="area-h">Opposite UMT &amp; nearby institutes</h2>
            <p className="lead">
              Situated in Block C-1, Phase 1 Faisal Garden near the Johar Town
              education corridor, with backup power, Wi-Fi, optional mess, and
              shared pantry essentials on site.
            </p>
            <ul className="campus-list">
              {nearbyInstitutes.map((c) => (
                <li key={c.name}>
                  <span>{c.name}</span>
                  <span className="badge badge--teal">{c.note}</span>
                </li>
              ))}
            </ul>
            <div className="quiet-links">
              <Link href="/facilities-and-safety">Safety &amp; Facilities</Link>
              <Link href="/admissions#rules">Rules &amp; Deposit Policy</Link>
              <Link href="/contact">Contact Details</Link>
            </div>
          </div>

          <MapVisual />
        </div>
      </section>

      <section className="section" aria-labelledby="umt-faq-h">
        <div className="shell faq-layout">
          <div>
            <span className="eyebrow">UMT Residence FAQ</span>
            <h2 id="umt-faq-h">Common questions before visiting</h2>
            <p className="lead">
              Straight answers on location, entry timings, admission documents,
              and parent tours.
            </p>
            <Link
              href="/admissions"
              className="btn btn--outline"
              style={{ marginTop: "0.75rem" }}
            >
              See Full Admissions &amp; Rules
            </Link>
          </div>
          <FAQ items={UMT_FAQS} />
        </div>
      </section>

      <section
        className="section section--sand"
        id="visit"
        aria-labelledby="visit-h"
      >
        <div className="shell apply__grid">
          <div>
            <span className="eyebrow">Book a Visit</span>
            <h2 id="visit-h">Visit opposite UMT before deciding</h2>
            <p className="lead">
              Parents and guardians are welcome during {HOURS.access} visiting
              hours. Send your details and we will confirm on WhatsApp.
            </p>
          </div>

          <div className="apply__form">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
