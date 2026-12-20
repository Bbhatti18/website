import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { FAQ } from "@/components/FAQ";
import { FAQS } from "@/lib/faq";
import { JsonLd, breadcrumbLd, faqPageLd } from "@/lib/schema";
import { HOURS } from "@/lib/hostel";

export const metadata: Metadata = {
  title: "Admissions, Rules & FAQ | Al Riwaaq Girls Hostel UMT",
  description:
    "Admission documents, security deposit and 30-day notice, utility billing, hostel timings and visitor rules at Al Riwaaq Girls Hostel near UMT Lahore.",
  alternates: { canonical: "/admissions" },
  openGraph: {
    title: "Admissions, Rules & FAQ | Al Riwaaq Girls Hostel UMT",
    description:
      "Admission documents, deposit and notice policy, utility billing, timings and visitor rules at Al Riwaaq Girls Hostel, Lahore.",
    url: "/admissions",
    type: "website",
    images: ["/og-default.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Admissions, Rules & FAQ | Al Riwaaq Girls Hostel UMT",
    description:
      "Admission documents, deposit and notice policy, utility billing, timings and visitor rules.",
    images: ["/og-default.svg"],
  },
};

const steps = [
  {
    n: 1,
    title: "Inquire",
    body: "Send the form or WhatsApp message with your preferred room tier.",
  },
  {
    n: 2,
    title: "Visit",
    body: "Tour available rooms and facilities with management. Parents welcome.",
  },
  {
    n: 3,
    title: "Documents",
    body: "Bring CNIC/B-Form, photo, and university enrolment or job letter.",
  },
  {
    n: 4,
    title: "Sign digitally",
    body: "Review your residency contract in the portal and sign online.",
  },
  {
    n: 5,
    title: "Move in",
    body: "Pay first month rent + deposit and get your instant PDF receipt.",
  },
];

const documents = [
  "CNIC or B-Form",
  "Recent passport-size photograph",
  "University/college enrolment or admission letter (students)",
  "Job letter or employee card (working women)",
  "Guardian contact details",
];

const rulesList = [
  {
    title: "Required documents",
    body: `At admission, bring: ${documents.join("; ")}.`,
  },
  {
    title: "Deposit & 30-day notice",
    body: "Security deposit equals one month's rent, refundable after a standard 30-day prior portal notice and room clearance.",
  },
  {
    title: "Utility & AC metering",
    body: "Electricity and AC usage are metered per room; winter geyser use is optional. Monthly bills are itemized in the portal.",
  },
  {
    title: "High-power appliances",
    body: "Heaters, cooking stoves, and irons are not allowed in rooms to prevent electrical hazards. Safety fine: PKR 10,000.",
  },
  {
    title: "Timings & quiet hours",
    body: `Hostel access runs ${HOURS.access}, with quiet hours from ${HOURS.quiet}. Late academic/work entry is arranged in advance.`,
  },
  {
    title: "Visitors & conduct",
    body: "Outside visitors are not allowed inside residential wings. Meetings happen in designated common areas with permission.",
  },
];

export default function AdmissionsPage() {
  return (
    <main id="main">
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Admissions, Rules & FAQ", path: "/admissions" },
          ]),
          faqPageLd(FAQS),
        ]}
      />

      <header className="page-hero">
        <div className="shell">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-current="page">Admissions, Rules &amp; FAQ</li>
            </ol>
          </nav>
          <h1>Admissions, rules &amp; common questions</h1>
          <p className="lead">
            Five simple steps from first message to move-in, with every hostel
            rule written clearly before you join.
          </p>
        </div>
      </header>

      <section className="section" aria-labelledby="process-h">
        <div className="shell">
          <div className="section-head">
            <div className="section-head__copy">
              <span className="eyebrow">How to Join</span>
              <h2 id="process-h">Five steps to move in</h2>
            </div>
          </div>

          <ol className="steps">
            {steps.map((s) => (
              <li key={s.n} className="steps__item">
                <span className="steps__num tnum" aria-hidden="true">
                  {s.n}
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="section section--sand"
        id="rules"
        aria-labelledby="rules-page-h"
      >
        <div className="shell">
          <div className="section-head">
            <div className="section-head__copy">
              <span className="eyebrow">Rules &amp; Policies</span>
              <h2 id="rules-page-h">Rules in plain language</h2>
            </div>
          </div>

          <div className="rules-grid rules-grid--stack">
            {rulesList.map((r) => (
              <article className="rule-card" key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-page-h">
        <div className="shell faq-layout">
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 id="faq-page-h">Questions parents &amp; students ask</h2>
            <p className="lead">
              Answers on admission papers, metered electricity/AC, timings, and
              deposit refunds.
            </p>
          </div>
          <FAQ items={FAQS} />
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="inquiry-h">
        <div className="shell apply__grid">
          <div>
            <span className="eyebrow">Check Availability</span>
            <h2 id="inquiry-h">Inquire about admission</h2>
            <p className="lead">
              Share your preferred room and move-in month and we will reply on
              WhatsApp with availability.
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
