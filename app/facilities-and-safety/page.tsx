import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, breadcrumbLd } from "@/lib/schema";
import { HOURS, PORTAL_URL } from "@/lib/hostel";
import {
  ClockIcon,
  MoonIcon,
  PortalIcon,
  ReceiptIcon,
  ShieldIcon,
  WrenchIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Safety & Facilities",
  description:
    "Safety routines and essential facilities at Al Riwaaq Girls Hostel opposite UMT Lahore: controlled access 8 AM–10 PM, logged entry/exit, 10 PM quiet hours, backup power, Wi-Fi, and resident portal.",
  alternates: { canonical: "/facilities-and-safety" },
  openGraph: {
    title: "Safety & Facilities | Al Riwaaq Girls Hostel",
    description:
      "Controlled entry, logged exits, warden supervision, 10 PM quiet hours, backup power, Wi-Fi, and resident portal at 6-C Faisal Garden, Lahore.",
    url: "/facilities-and-safety",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Safety & Facilities | Al Riwaaq Girls Hostel",
    description:
      "Controlled entry, logged exits, warden supervision, 10 PM quiet hours, and resident portal.",
    images: ["/og-image.png"],
  },
};

const security = [
  {
    icon: <ShieldIcon />,
    title: "Controlled access hours",
    body: `Entry operates ${HOURS.access}. Premises are female-only and supervised.`,
  },
  {
    icon: <ClockIcon />,
    title: "Entry & exit register",
    body: "Arrivals and departures are logged daily for accountability.",
  },
  {
    icon: <MoonIcon />,
    title: "Quiet hours from 10:00 PM",
    body: "Observed nightly for calm study and rest.",
  },
  {
    icon: <ShieldIcon />,
    title: "Warden supervision",
    body: "On-site warden and management oversee daily routines.",
  },
];

const facilities = [
  {
    icon: <ReceiptIcon />,
    title: "Backup power & Wi-Fi",
    body: "Generator backup and internet connectivity for daily study needs.",
  },
  {
    icon: <WrenchIcon />,
    title: "Mess option & pantry",
    body: "Optional meal service, shared kitchen area, and on-site essentials.",
  },
  {
    icon: <PortalIcon />,
    title: "Resident portal",
    body: "Manage notices, billing records, receipts, and maintenance requests online.",
  },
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
          <h1>Safety &amp; facilities</h1>
          <p className="lead">
            The essential routines and facilities in place at 6-C Faisal Garden,
            opposite UMT Lahore.
          </p>
        </div>
      </header>

      <section className="section" aria-labelledby="sec-h">
        <div className="shell">
          <div className="section-head">
            <div className="section-head__copy">
              <span className="eyebrow">Safety</span>
              <h2 id="sec-h">Daily supervision</h2>
            </div>
          </div>
          <div className="feature-grid">
            {security.map((s) => (
              <article className="portal-point" key={s.title}>
                <span
                  className="highlight-item__icon"
                  style={{ marginBottom: "0.6rem" }}
                >
                  {s.icon}
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="fac-h">
        <div className="shell">
          <div className="section-head">
            <div className="section-head__copy">
              <span className="eyebrow">Essentials</span>
              <h2 id="fac-h">Core facilities</h2>
            </div>
          </div>
          <div className="feature-grid feature-grid--5">
            {facilities.map((f) => (
              <article className="portal-point" key={f.title}>
                <span
                  className="highlight-item__icon"
                  style={{ marginBottom: "0.6rem" }}
                >
                  {f.icon}
                </span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>

          <div className="cta-band">
            <p>
              <strong>Visit in person or access your account.</strong> Parents
              and guardians are welcome by prior arrangement.
            </p>
            <div className="page-hero__ctas" style={{ marginTop: 0 }}>
              <a
                className="btn btn--outline-light"
                href={PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Resident Portal
              </a>
              <Link className="btn btn--light" href="/#apply">
                Book a Visit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
