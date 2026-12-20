import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { JsonLd, breadcrumbLd } from "@/lib/schema";
import { HOURS, PROPERTY_GALLERY } from "@/lib/hostel";
import {
  ClockIcon,
  MoonIcon,
  PinIcon,
  PortalIcon,
  ReceiptIcon,
  ShieldIcon,
  SnowIcon,
  WrenchIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Safety & Facilities | Al Riwaaq Girls Hostel Near UMT",
  description:
    "How Al Riwaaq Girls Hostel at 6-C Faisal Garden Lahore keeps residents safe: controlled entry 8 AM–10 PM, entry/exit register, warden supervision, 10 PM quiet hours, backup generator and digital portal.",
  alternates: { canonical: "/facilities-and-safety" },
  openGraph: {
    title: "Safety & Facilities | Al Riwaaq Girls Hostel Near UMT",
    description:
      "Controlled entry, logged exits, warden supervision, 10 PM quiet hours and transparent metered utilities at 6-C Faisal Garden, Lahore.",
    url: "/facilities-and-safety",
    type: "website",
    images: ["/og-default.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Safety & Facilities | Al Riwaaq Girls Hostel Near UMT",
    description:
      "Controlled entry, logged exits, warden supervision, 10 PM quiet hours and transparent metered utilities.",
    images: ["/og-default.svg"],
  },
};

const security = [
  {
    icon: <ShieldIcon />,
    title: "Controlled access hours",
    body: `Entry operates ${HOURS.access}. Premises remain strictly female-only and supervised.`,
  },
  {
    icon: <ClockIcon />,
    title: "Entry & exit register",
    body: "Every arrival and departure is logged cleanly for accountability.",
  },
  {
    icon: <MoonIcon />,
    title: "Nightly 10 PM quiet hours",
    body: "Enforced every night for uninterrupted study and rest.",
  },
  {
    icon: <ShieldIcon />,
    title: "Warden & management oversight",
    body: "Resident warden and management staff oversee daily life day and night.",
  },
];

const facilities = [
  {
    icon: <SnowIcon />,
    title: "AC & cooler options",
    body: "Split AC and cooler options across tiers with individual metering.",
  },
  {
    icon: <PortalIcon />,
    title: "Digital resident portal",
    body: "Contracts, itemized invoices, PDF receipts, and notices in one place.",
  },
  {
    icon: <ReceiptIcon />,
    title: "24/7 generator & Wi-Fi",
    body: "Backup generator support, Wi-Fi, optional 3-time mess, and tuck shop.",
  },
  {
    icon: <WrenchIcon />,
    title: "Maintenance requests",
    body: "Report repairs from your phone and track them until completed.",
  },
  {
    icon: <PinIcon />,
    title: "Opposite UMT Lahore",
    body: "Located at 6-C, Block C-1, Phase 1 Faisal Garden opposite UMT.",
  },
];

const parentChecks = [
  "Inspect the daily entry and exit register system in person",
  "Meet the resident warden and discuss daily supervision routines",
  "Review the written conduct and appliance policy beforehand",
  "View sample itemized portal invoices and instant PDF receipts",
  "Walk through available rooms, attached baths, lounge, and kitchen",
];

export default function FacilitiesSafetyPage() {
  return (
    <main id="main">
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Safety & Facilities", path: "/facilities-and-safety" },
        ])}
      />

      <header className="page-hero">
        <div className="shell">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-current="page">Safety &amp; Facilities</li>
            </ol>
          </nav>
          <h1>Safety &amp; facilities at Al Riwaaq Girls Hostel near UMT</h1>
          <p className="lead">
            For parents choosing a hostel in Lahore for their daughter, we show
            the exact daily routines, supervision, and facilities in place.
          </p>
        </div>
      </header>

      <section className="section" aria-labelledby="sec-h">
        <div className="shell">
          <div className="section-head">
            <div className="section-head__copy">
              <span className="eyebrow">Security &amp; Daily Routine</span>
              <h2 id="sec-h">How daily safety works here</h2>
            </div>
          </div>
          <div className="feature-grid">
            {security.map((s) => (
              <article className="portal-point" key={s.title}>
                <span className="highlight-item__icon" style={{ marginBottom: "0.6rem" }}>
                  {s.icon}
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--teal" aria-labelledby="for-parents-h">
        <div className="shell two-col">
          <div>
            <span className="eyebrow">For Parents &amp; Guardians</span>
            <h2 id="for-parents-h">What you can check on your visit</h2>
            <p className="lead">
              Parents and guardians are welcome on hostel tours at 6-C Faisal
              Garden to check everything firsthand.
            </p>
          </div>
          <ul className="check-list">
            {parentChecks.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="fac-h">
        <div className="shell">
          <div className="section-head">
            <div className="section-head__copy">
              <span className="eyebrow">Facilities</span>
              <h2 id="fac-h">What living here includes</h2>
            </div>
          </div>
          <div className="feature-grid feature-grid--5">
            {facilities.map((f) => (
              <article className="portal-point" key={f.title}>
                <span className="highlight-item__icon" style={{ marginBottom: "0.6rem" }}>
                  {f.icon}
                </span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>

          <div className="photo-mosaic__sub" style={{ marginTop: "2rem" }}>
            {PROPERTY_GALLERY.map((item) => (
              <figure className="photo-tile photo-tile--small" key={item.src}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={960}
                  height={720}
                  sizes="(max-width: 860px) 100vw, 45vw"
                />
                <figcaption>{item.title}</figcaption>
              </figure>
            ))}
          </div>

          <div className="cta-band">
            <p>
              <strong>Come see the hostel in person.</strong> Book a tour with
              management during visiting hours.
            </p>
            <Link className="btn btn--light" href="/#apply">
              Book a Visit
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
