import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { HeroSection } from "@/components/HeroSection";
import { RoomShowcase } from "@/components/RoomShowcase";
import { PortalShowcase } from "@/components/PortalShowcase";
import { MapVisual } from "@/components/MapVisual";
import { FAQ } from "@/components/FAQ";
import { ContactForm } from "@/components/ContactForm";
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
  waLink,
} from "@/lib/hostel";
import { FAQS } from "@/lib/faq";
import { JsonLd, faqPageLd, lodgingBusinessLd } from "@/lib/schema";
import {
  Checkmark,
  ClockIcon,
  MoonIcon,
  PinIcon,
  ShieldIcon,
  SnowIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Al Riwaaq Girls Hostel Near UMT Lahore | AC Rooms from PKR 13,000",
  description:
    "Safe, study-friendly girls hostel at 6-C Faisal Garden opposite UMT Lahore. AC and attached-bath rooms from PKR 13,000, controlled entry, 10 PM quiet hours and digital billing.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Al Riwaaq Girls Hostel Near UMT Lahore | AC Rooms from PKR 13,000",
    description:
      "Al Riwaaq Girls Hostel opposite UMT Lahore: controlled entry, 10 PM quiet hours, AC rooms and a transparent digital portal. See rooms from PKR 13,000.",
    url: "/",
    type: "website",
    images: ["/og-default.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Al Riwaaq Girls Hostel Near UMT Lahore | AC Rooms from PKR 13,000",
    description:
      "Al Riwaaq Girls Hostel opposite UMT Lahore: controlled entry, 10 PM quiet hours, AC rooms and a transparent digital portal. See rooms from PKR 13,000.",
    images: ["/og-default.svg"],
  },
};

const HOUSE_RULES = [
  {
    title: "30-day vacating notice & deposit",
    body: "Give 30 days' prior notice through the resident portal and complete room clearance. Your 1-month security deposit is refunded in full under standard terms.",
  },
  {
    title: "Metered electricity & AC",
    body: "Electricity and AC usage are metered per room; winter geyser use is optional and billed only when used. Everything is itemized on your monthly bill.",
  },
  {
    title: "High-power appliance safety",
    body: "Heaters, cooking stoves, and irons are not allowed in rooms to protect everyone from electrical hazards. Violations carry a PKR 10,000 safety fine.",
  },
  {
    title: "Hostel timings & visitors",
    body: `Controlled access operates ${HOURS.access}, with quiet hours from ${HOURS.quiet}. Outside visitors stay in designated common areas with management permission.`,
  },
];

export default function HomePage() {
  return (
    <main id="main">
      <JsonLd data={[lodgingBusinessLd(), faqPageLd(FAQS)]} />

      {/* ---------- Hero ---------- */}
      <HeroSection />

      {/* ---------- Key Hostel Highlights ---------- */}
      <section className="highlights" aria-label="Hostel highlights">
        <div className="shell highlights__grid">
          <div className="highlight-item">
            <span className="highlight-item__icon">
              <PinIcon />
            </span>
            <div>
              <strong>Opposite UMT Campus</strong>
              <span>6-C Block C-1 Faisal Garden, Lahore</span>
            </div>
          </div>

          <div className="highlight-item">
            <span className="highlight-item__icon">
              <ShieldIcon />
            </span>
            <div>
              <strong>Controlled Entry (8 AM – 10 PM)</strong>
              <span>Female-only building, logged register &amp; warden</span>
            </div>
          </div>

          <div className="highlight-item">
            <span className="highlight-item__icon">
              <SnowIcon />
            </span>
            <div>
              <strong>24/7 Backup Power &amp; Wi-Fi</strong>
              <span>AC rooms, 3-time mess option &amp; tuck shop</span>
            </div>
          </div>

          <div className="highlight-item">
            <span className="highlight-item__icon">
              <MoonIcon />
            </span>
            <div>
              <strong>10:00 PM Quiet Hours</strong>
              <span>Calm study environment every night</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Rooms & Pricing ---------- */}
      <section className="section" id="rooms" aria-labelledby="rooms-h">
        <div className="shell">
          <RoomShowcase />
          <div className="rooms-footnote">
            <span>
              Security deposit is equal to one month&rsquo;s rent (refundable
              with 30 days&rsquo; notice). Photos show actual rooms at 6-C
              Faisal Garden.
            </span>
            <Link href="/rooms" className="btn btn--outline btn--small">
              See Full Room &amp; Policy Guide
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Photo Gallery Mosaic ---------- */}
      <section className="section section--sand" id="gallery" aria-labelledby="gallery-h">
        <div className="shell">
          <div className="section-head">
            <div className="section-head__copy">
              <span className="eyebrow">Inside the Hostel</span>
              <h2 id="gallery-h">See our building, rooms, lounge &amp; kitchen</h2>
              <p className="lead">
                Real photographs from 6-C Faisal Garden so students and parents
                know what to expect before visiting.
              </p>
            </div>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline"
            >
              View More on Facebook
            </a>
          </div>

          <div className="photo-mosaic">
            <figure className="photo-tile photo-tile--tall">
              <Image
                src="/images/real/exterior.jpg"
                alt="Al Riwaaq Girls Hostel three-story cream building exterior at 6-C Faisal Garden opposite UMT Lahore"
                width={960}
                height={960}
                sizes="(max-width: 860px) 100vw, 54vw"
              />
              <figcaption>Hostel Exterior &middot; 6-C Faisal Garden</figcaption>
            </figure>

            <div className="photo-mosaic__sub">
              <figure className="photo-tile photo-tile--small">
                <Image
                  src="/images/real/twin-room.jpg"
                  alt="Carpeted two-sharing room with wooden single beds"
                  width={960}
                  height={720}
                  sizes="(max-width: 860px) 50vw, 23vw"
                />
                <figcaption>Carpeted Twin Room</figcaption>
              </figure>

              <figure className="photo-tile photo-tile--small">
                <Image
                  src="/images/real/corridor-2024.jpg"
                  alt="Bright tiled corridor with numbered room doors"
                  width={480}
                  height={544}
                  sizes="(max-width: 860px) 50vw, 23vw"
                />
                <figcaption>Bright Corridor</figcaption>
              </figure>

              <figure className="photo-tile photo-tile--small">
                <Image
                  src="/images/real/lounge.jpg"
                  alt="Residents sofa lounge and common area"
                  width={960}
                  height={720}
                  sizes="(max-width: 860px) 50vw, 23vw"
                />
                <figcaption>Sofa Lounge</figcaption>
              </figure>

              <figure className="photo-tile photo-tile--small">
                <Image
                  src="/images/real/kitchen.jpg"
                  alt="Clean kitchen pantry with wooden cabinets and refrigerator"
                  width={960}
                  height={720}
                  sizes="(max-width: 860px) 50vw, 23vw"
                />
                <figcaption>Kitchen &amp; Fridge</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Safety & Facilities Two-Panel ---------- */}
      <section className="section" id="safety" aria-labelledby="safety-h">
        <div className="shell">
          <div className="section-head">
            <div className="section-head__copy">
              <span className="eyebrow">Safety &amp; Facilities</span>
              <h2 id="safety-h">Built for parents&rsquo; peace of mind and students&rsquo; daily comfort</h2>
            </div>
            <Link href="/facilities-and-safety" className="btn btn--outline">
              Full Safety &amp; Parent Checklist
            </Link>
          </div>

          <div className="split-panels">
            <div className="panel-teal">
              <span className="eyebrow">For Parents &amp; Guardians</span>
              <h3>How we keep residents safe</h3>
              <ul className="panel-list">
                <li>
                  <span className="panel-icon"><ShieldIcon /></span>
                  <div>
                    <strong>Female-only controlled access (8 AM – 10 PM)</strong>
                    Strictly supervised entry gate with no outside visitors inside residential wings.
                  </div>
                </li>
                <li>
                  <span className="panel-icon"><ClockIcon /></span>
                  <div>
                    <strong>Written entry &amp; exit register</strong>
                    Every resident arrival and departure is logged so records stay clear.
                  </div>
                </li>
                <li>
                  <span className="panel-icon"><MoonIcon /></span>
                  <div>
                    <strong>10:00 PM quiet study hours</strong>
                    Enforced nightly across all floors for uninterrupted study and sleep.
                  </div>
                </li>
                <li>
                  <span className="panel-icon"><ShieldIcon /></span>
                  <div>
                    <strong>Resident warden &amp; management oversight</strong>
                    On-site supervision day and night with strict conduct standards.
                  </div>
                </li>
              </ul>
            </div>

            <div className="panel-sand">
              <span className="eyebrow">Daily Living Facilities</span>
              <h3>Everything inside the hostel</h3>
              <ul className="panel-list">
                <li>
                  <span className="panel-icon"><SnowIcon /></span>
                  <div>
                    <strong>AC, room cooler &amp; optional winter geyser</strong>
                    Metered fairly per room so you only pay for what you use.
                  </div>
                </li>
                <li>
                  <span className="panel-icon"><Checkmark /></span>
                  <div>
                    <strong>24/7 backup generator &amp; Wi-Fi</strong>
                    Reliable power and internet for online classes and late assignments.
                  </div>
                </li>
                <li>
                  <span className="panel-icon"><Checkmark /></span>
                  <div>
                    <strong>Optional 3-time mess, kitchen &amp; tuck shop</strong>
                    Fresh meals option plus shared kitchen fridge/cabinets and on-site snacks.
                  </div>
                </li>
                <li>
                  <span className="panel-icon"><Checkmark /></span>
                  <div>
                    <strong>Spacious rooms with wardrobes &amp; attached baths</strong>
                    Furnished beds, wardrobes, mirrors, and attached washroom options.
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Resident Portal & Cost Estimator ---------- */}
      <section className="section section--sand" id="portal" aria-labelledby="portal-h">
        <div className="shell">
          <PortalShowcase />
        </div>
      </section>

      {/* ---------- House Rules ---------- */}
      <section className="section" id="rules" aria-labelledby="rules-h">
        <div className="shell">
          <div className="section-head">
            <div className="section-head__copy">
              <span className="eyebrow">Hostel Rules</span>
              <h2 id="rules-h">Plain rules shared before you join</h2>
            </div>
            <Link href="/admissions#rules" className="btn btn--outline">
              Read Admissions &amp; All Rules
            </Link>
          </div>

          <div className="rules-grid">
            {HOUSE_RULES.map((r) => (
              <article className="rule-card" key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Location & Google Map ---------- */}
      <section className="section section--sand" id="location" aria-labelledby="loc-h">
        <div className="shell location__grid">
          <div>
            <span className="eyebrow">Location</span>
            <h2 id="loc-h">Opposite UMT in Faisal Garden, Lahore</h2>
            <p className="lead">{ADDRESS_LINE}</p>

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

            <Link href="/girls-hostel-near-umt" className="btn btn--outline btn--small">Girls hostel near UMT</Link>
              <Link href="/contact" className="btn btn--outline">
              Contact Details &amp; Directions
            </Link>
          </div>

          <MapVisual />
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section" id="faq" aria-labelledby="faq-h">
        <div className="shell faq-layout">
          <div>
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2 id="faq-h">Answers for students &amp; parents</h2>
            <p className="lead">
              Quick answers about admission documents, security deposits,
              metered AC bills, curfews, and visitors.
            </p>
            <Link href="/admissions" className="btn btn--outline" style={{ marginTop: "0.75rem" }}>
              See 5-Step Admission Process
            </Link>
          </div>

          <FAQ items={FAQS} />
        </div>
      </section>

      {/* ---------- Book a Visit / Apply ---------- */}
      <section className="section section--sand" id="apply" aria-labelledby="apply-h">
        <div className="shell apply__grid">
          <div>
            <span className="eyebrow">Book a Visit or Inquire</span>
            <h2 id="apply-h">Come see the rooms before you decide</h2>
            <p className="lead">
              Choose your preferred room tier and let us know when you plan to
              move in. Parents and guardians are always welcome to tour the
              hostel.
            </p>

            <ul className="apply__points">
              <li>
                <Checkmark />
                <span>Inspect available rooms, attached baths &amp; lounge</span>
              </li>
              <li>
                <Checkmark />
                <span>Review metered AC billing &amp; refundable deposit policy</span>
              </li>
              <li>
                <Checkmark />
                <span>Meet management during 8:00 AM – 10:00 PM visiting hours</span>
              </li>
            </ul>

            <p style={{ fontSize: "0.94rem", color: "var(--ink-soft)" }}>
              Call <a href={telLink()}><strong>{PHONE_DISPLAY}</strong></a> ({SECONDARY_PHONES.join(" / ")}), message on{" "}
              <a href={waLink("Assalam-o-alaikum, I'd like to book a hostel visit.")}>
                <strong>WhatsApp</strong>
              </a>
              , or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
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
