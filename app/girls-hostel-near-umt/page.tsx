import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { RoomCard } from "@/components/RoomCard";
import { ContactForm } from "@/components/ContactForm";
import { MapVisual } from "@/components/MapVisual";
import {
  ADDRESS_LINE,
  CAMPUSES,
  GOOGLE_RATING,
  HOURS,
  PHONE_DISPLAY,
  ROOM_TIERS,
  SITE_URL,
  telLink,
  waLink,
} from "@/lib/hostel";
import { JsonLd, breadcrumbLd, lodgingBusinessLd } from "@/lib/schema";
import { MoonIcon, PinIcon, ShieldIcon, SnowIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Girls Hostel Near UMT Lahore | Al Riwaaq",
  description:
    "Looking for a girls hostel near UMT Lahore? Al Riwaaq Girls Hostel sits opposite UMT at 6-C Faisal Garden: AC rooms from PKR 13,000, controlled entry, 10 PM quiet hours.",
  alternates: { canonical: "/girls-hostel-near-umt" },
  openGraph: {
    title: "Girls Hostel Near UMT Lahore | Al Riwaaq",
    description:
      "Girls hostel near UMT Lahore: opposite the campus at 6-C Faisal Garden. AC and attached-bath rooms from PKR 13,000, controlled entry and transparent billing.",
    url: "/girls-hostel-near-umt",
    type: "website",
    images: ["/og-default.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Girls Hostel Near UMT Lahore | Al Riwaaq",
    description:
      "Girls hostel near UMT Lahore: opposite the campus at 6-C Faisal Garden. AC rooms from PKR 13,000, controlled entry and transparent billing.",
    images: ["/og-default.svg"],
  },
};

const walkable = [
  { icon: <PinIcon />, title: "Opposite UMT", body: "6-C Faisal Garden, directly across from the UMT campus gates." },
  { icon: <ShieldIcon />, title: "Controlled entry", body: `Access ${HOURS.access} with a logged entry/exit register and a resident warden.` },
  { icon: <MoonIcon />, title: "Quiet from 10 PM", body: "Study hours enforced nightly so exam weeks do not ruin your sleep." },
  { icon: <SnowIcon />, title: "AC rooms", body: "AC and non-AC options, metered per room, plus 24/7 backup power." },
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
              <li><Link href="/">Home</Link></li>
              <li aria-current="page">Girls Hostel Near UMT</li>
            </ol>
          </nav>
          <h1>Girls hostel near UMT Lahore: Al Riwaaq, at 6-C Faisal Garden</h1>
          <p className="lead">
            Searching for a girls hostel near UMT? Al Riwaaq Girls Hostel is
            opposite the campus at 6-C Block C-1, Phase 1 Faisal Garden, Lahore,
            with AC and attached-bath rooms from PKR 13,000/month.
          </p>
          <div className="page-hero__ctas">
            <a className="btn btn--coral" href={waLink("Assalam-o-alaikum, I'd like to check room availability at Al Riwaaq Girls Hostel near UMT.")}>
              Check Availability on WhatsApp
            </a>
            <Link className="btn btn--outline" href="/#apply">Book a Visit</Link>
            <a className="btn btn--outline" href={telLink()}>Call {PHONE_DISPLAY}</a>
          </div>
        </div>
      </header>

      <section className="section" aria-labelledby="why-h">
        <div className="shell">
          <div className="section-head">
            <div className="section-head__copy">
              <span className="eyebrow">Why students pick it</span>
              <h2 id="why-h">The shortest commute to UMT in a safe building</h2>
              <p className="lead">
                Rated {GOOGLE_RATING.score} across {GOOGLE_RATING.count} Google
                reviews. Walk to class, come back to a supervised, female-only
                residence.
              </p>
            </div>
          </div>
          <div className="options-grid options-grid--4">
            {walkable.map((w) => (
              <article className="option-card" key={w.title}>
                <span className="highlight-item__icon">{w.icon}</span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="rooms-h">
        <div className="shell">
          <div className="section-head">
            <div className="section-head__copy">
              <span className="eyebrow">Rooms &amp; rates</span>
              <h2 id="rooms-h">Near-UMT rooms from PKR 13,000</h2>
            </div>
            <Link className="btn btn--outline" href="/rooms">Compare all rooms</Link>
          </div>
          <div className="rooms-grid">
            {ROOM_TIERS.map((t) => (
              <RoomCard key={t.slug} tier={t} featured={t.popular} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="near-h">
        <div className="shell two-col">
          <div>
            <span className="eyebrow">Around the hostel</span>
            <h2 id="near-h">What is nearby</h2>
            <ul className="campus-list">
              {CAMPUSES.map((c) => (
                <li key={c.name}>
                  <span>{c.name}</span>
                  <span className="badge badge--teal">{c.commute}</span>
                </li>
              ))}
            </ul>
            <p className="lead" style={{ marginTop: "1rem" }}>
              Address: {ADDRESS_LINE}
            </p>
            <p>
              Coming from another city?{" "}
              <Link href="/admissions">Read the admission process</Link> or{" "}
              <a href={waLink()}>message us on WhatsApp</a> and we will arrange a
              tour time, parents welcome.
            </p>
          </div>
          <div>
            <MapVisual />
            <div className="apply__form" style={{ marginTop: "1.4rem" }}>
              <h2>Book a visit</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="shell cta-band">
          <p>
            <strong>Prefer to see it first?</strong> Visit the hostel, check the
            rooms and the register, and meet the warden before deciding.
          </p>
          <Link className="btn btn--primary" href="/contact">Map &amp; directions</Link>
        </div>
      </section>
    </main>
  );
}
