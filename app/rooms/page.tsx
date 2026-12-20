import type { Metadata } from "next";
import Link from "next/link";
import { RoomCard } from "@/components/RoomCard";
import { SECURITY_DEPOSIT, ROOM_TIERS } from "@/lib/hostel";
import { JsonLd, breadcrumbLd, priceSpecLd } from "@/lib/schema";
import { BathIcon, Checkmark, SnowIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Rooms & Pricing | Al Riwaaq Girls Hostel Near UMT",
  description:
    "Compare room tiers at Al Riwaaq Girls Hostel near UMT Lahore: shared 3–5 from PKR 13,000, 2-sharing PKR 15,000–17,000 with AC & attached bath options, single private PKR 28,000/month.",
  alternates: { canonical: "/rooms" },
  openGraph: {
    title: "Rooms & Pricing | Al Riwaaq Girls Hostel Near UMT",
    description:
      "Shared 3–5 from PKR 13,000, 2-sharing PKR 15,000–17,000, single private PKR 28,000. AC and attached bath options at 6-C Faisal Garden, Lahore.",
    url: "/rooms",
    type: "website",
    images: ["/og-default.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rooms & Pricing | Al Riwaaq Girls Hostel Near UMT",
    description:
      "Shared 3–5 from PKR 13,000, 2-sharing PKR 15,000–17,000, single private PKR 28,000. AC and attached bath options.",
    images: ["/og-default.svg"],
  },
};

const includes = [
  "Controlled female-only premises with entry/exit register",
  "10:00 PM quiet study hours, every night",
  "Warden & management supervision day and night",
  "24/7 backup generator & Wi-Fi",
  "Digital resident portal: contract, invoices, instant PDF receipts",
  "Metered electricity/AC billing with zero hidden charges",
];

const options = [
  {
    icon: <SnowIcon />,
    title: "AC & non-AC options",
    body: "Choose air-conditioned rooms in the tiers that support it; AC consumption is metered per room.",
  },
  {
    icon: <BathIcon />,
    title: "Attached or shared bath",
    body: "Attached washrooms in 2-sharing and single private rooms; shared bathrooms in the 3–5 sharing tier.",
  },
  {
    icon: <Checkmark />,
    title: "Optional winter geyser",
    body: "Winter hot-water geyser access is optional and billed only during months you opt in.",
  },
];

export default function RoomsPage() {
  return (
    <main id="main">
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Rooms & Pricing", path: "/rooms" },
          ]),
          priceSpecLd(),
        ]}
      />

      <header className="page-hero">
        <div className="shell">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-current="page">Rooms &amp; Pricing</li>
            </ol>
          </nav>
          <h1>Rooms &amp; monthly rent at Al Riwaaq Girls Hostel near UMT</h1>
          <p className="lead">
            Three clear room tiers at 6-C Faisal Garden, opposite UMT Lahore.
            Every room includes the same safety routine, generator backup, and
            portal billing.
          </p>
        </div>
      </header>

      <section className="section" aria-labelledby="tiers-h">
        <div className="shell">
          <h2 id="tiers-h" className="sr-only">
            Room tiers
          </h2>
          <div className="rooms-grid">
            {ROOM_TIERS.map((t) => (
              <RoomCard key={t.slug} tier={t} featured={t.popular} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="deposit-h">
        <div className="shell two-col">
          <div>
            <span className="eyebrow">Deposit &amp; Billing</span>
            <h2 id="deposit-h">Security deposit &amp; utility policy</h2>
            <p>
              <strong>Security deposit:</strong> {SECURITY_DEPOSIT} Returned
              after room clearance is completed.
            </p>
            <p>
              <strong>Utilities:</strong> electricity and AC consumption are
              metered per room, and winter geyser use is optional. Monthly
              portal invoices show rent and utility lines clearly with instant
              PDF receipts.
            </p>
            <p>
              <strong>Vacating notice:</strong> a 30-day prior written notice
              submitted in the portal is required before leaving.
            </p>
          </div>
          <div className="card">
            <h3>Included with every room</h3>
            <ul className="tick-list" style={{ marginTop: "0.9rem" }}>
              {includes.map((i) => (
                <li key={i}>
                  <Checkmark />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="options-h">
        <div className="shell">
          <div className="section-head">
            <div className="section-head__copy">
              <span className="eyebrow">Room Options</span>
              <h2 id="options-h">What you can choose</h2>
            </div>
          </div>

          <div className="options-grid">
            {options.map((o) => (
              <article className="option-card" key={o.title}>
                <span className="highlight-item__icon" style={{ marginBottom: "0.7rem" }}>
                  {o.icon}
                </span>
                <h3>{o.title}</h3>
                <p>{o.body}</p>
              </article>
            ))}
          </div>

          <div className="cta-band">
            <p>
              <strong>Not sure which tier fits?</strong> Shared 3–5 is the most
              economical; 2-sharing is most popular for space and attached
              baths; single is best for full quiet privacy.
            </p>
            <Link className="btn btn--light" href="/#apply">
              Check Availability
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
