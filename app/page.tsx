import Link from "next/link";
import type { Metadata } from "next";
import { HeroSection } from "@/components/HeroSection";
import { MapVisual } from "@/components/MapVisual";
import { FAQ } from "@/components/FAQ";
import { ContactForm } from "@/components/ContactForm";
import {
  ADDRESS_LINE,
  EMAIL,
  FACEBOOK_URL,
  HOURS,
  PHONE_DISPLAY,
  PORTAL_URL,
  SECONDARY_PHONES,
  telLink,
  waLink,
} from "@/lib/hostel";
import { FAQS } from "@/lib/faq";
import { JsonLd, faqPageLd, lodgingBusinessLd } from "@/lib/schema";
import {
  MoonIcon,
  PinIcon,
  PortalIcon,
  ShieldIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Al Riwaaq Girls Hostel | Opposite UMT Lahore",
  description:
    "Girls hostel near UMT Lahore: Al Riwaaq Girls Hostel at 6-C Faisal Garden. Supervised female-only residence, controlled entry, 10 PM quiet hours, Wi-Fi and resident portal.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Al Riwaaq Girls Hostel | Opposite UMT Lahore",
    description:
      "Quiet, supervised female-only residence opposite UMT Lahore with controlled entry, 10 PM quiet hours, and resident portal.",
    url: "/",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Al Riwaaq Girls Hostel | Opposite UMT Lahore",
    description:
      "Quiet, supervised female-only residence opposite UMT Lahore with controlled entry, 10 PM quiet hours, and resident portal.",
    images: ["/og-image.png"],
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

      <HeroSection />

      <section className="highlights" aria-label="Hostel essentials">
        <div className="shell highlights__grid">
          <div className="highlight-item">
            <span className="highlight-item__icon">
              <PinIcon />
            </span>
            <div>
              <strong>Opposite UMT</strong>
              <span>6-C Block C-1, Faisal Garden</span>
            </div>
          </div>

          <div className="highlight-item">
            <span className="highlight-item__icon">
              <ShieldIcon />
            </span>
            <div>
              <strong>Female-Only &amp; Supervised</strong>
              <span>Access {HOURS.access}</span>
            </div>
          </div>

          <div className="highlight-item">
            <span className="highlight-item__icon">
              <MoonIcon />
            </span>
            <div>
              <strong>Quiet Hours &middot; {HOURS.quiet}</strong>
              <span>Backup power &amp; Wi-Fi</span>
            </div>
          </div>

          <div className="highlight-item">
            <span className="highlight-item__icon">
              <PortalIcon />
            </span>
            <div>
              <strong>
                <a href={PORTAL_URL} target="_blank" rel="noopener noreferrer">
                  Resident Portal
                </a>
              </strong>
              <span>resident.alriwaaq.com</span>
            </div>
          </div>
        </div>
      </section>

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

      <section className="section section--sand" id="location" aria-labelledby="loc-h">
        <div className="shell location__grid">
          <div>
            <span className="eyebrow">Location &amp; Portal</span>
            <h2 id="loc-h">Simple living opposite UMT Lahore</h2>
            <p className="lead">{ADDRESS_LINE}</p>

            <dl className="contact-list">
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
                <dt>Current Residents</dt>
                <dd>
                  <a href={PORTAL_URL} target="_blank" rel="noopener noreferrer">
                    resident.alriwaaq.com
                  </a>
                </dd>
              </div>
            </dl>

            <div className="quiet-links">
              <Link href="/facilities-and-safety">Safety &amp; Facilities</Link>
              <Link href="/admissions">Admissions &amp; FAQ</Link>
              <Link href="/girls-hostel-near-umt">Near UMT</Link>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </div>
          </div>

          <MapVisual />
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-h">
        <div className="shell faq-layout">
          <div>
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2 id="faq-h">Answers for students &amp; parents</h2>
            <p className="lead">
              Quick answers about admission documents, security deposits,
              metered AC bills, curfews, and visitors.
            </p>
            <Link
              href="/admissions"
              className="btn btn--outline"
              style={{ marginTop: "0.75rem" }}
            >
              See 5-Step Admission Process
            </Link>
          </div>

          <FAQ items={FAQS} />
        </div>
      </section>

      <section className="section section--sand" id="apply" aria-labelledby="apply-h">
        <div className="shell apply__grid">
          <div>
            <span className="eyebrow">Book a Visit</span>
            <h2 id="apply-h">Arrange a tour with management</h2>
            <p className="lead">
              Parents and guardians are welcome during visiting hours (
              {HOURS.access}). Send a short message and we will confirm on
              WhatsApp.
            </p>
            <p style={{ fontSize: "0.94rem", color: "var(--ink-soft)" }}>
              Or reach us directly on{" "}
              <a
                href={waLink(
                  "Assalam-o-alaikum, I'd like to book a visit at Al Riwaaq Girls Hostel.",
                )}
              >
                <strong>WhatsApp</strong>
              </a>{" "}
              or <a href={telLink()}><strong>{PHONE_DISPLAY}</strong></a>.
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
