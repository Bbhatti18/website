"use client";

import { useState } from "react";

const SAMPLE_TIERS = [
  { label: "Shared (3–5 Bed)", rent: 13500 },
  { label: "2-Sharing", rent: 16000 },
  { label: "Single Private", rent: 28000 },
];

const PORTAL_POINTS = [
  {
    title: "Digital Residency Contract",
    body: "Signed online at move-in so rules and refund terms are always visible.",
  },
  {
    title: "Itemized Monthly Bills",
    body: "Fixed room rent separated clearly from metered electricity/AC units.",
  },
  {
    title: "Instant PDF Receipts",
    body: "Downloadable payment receipts generated automatically for parents and students.",
  },
  {
    title: "Maintenance Requests",
    body: "Report repairs from your phone and track them until fixed.",
  },
];

export function PortalShowcase() {
  const [tierIdx, setTierIdx] = useState(1);
  const [geyser, setGeyser] = useState(false);

  const selected = SAMPLE_TIERS[tierIdx];
  const meteredSample = 2400; // illustrative sample
  const geyserCharge = geyser ? 1200 : 0; // illustrative sample
  const total = selected.rent + meteredSample + geyserCharge;

  return (
    <div className="portal-grid">
      <div>
        <span className="eyebrow">Digital Resident Portal</span>
        <h2 id="portal-h">Clear monthly billing parents can verify</h2>
        <p className="lead">
          No lost paper slips or confusion over rent and AC bills. Every
          resident receives a portal login with itemized invoices, instant PDF
          receipts, and repair tracking.
        </p>

        <div className="portal-points">
          {PORTAL_POINTS.map((p) => (
            <article className="portal-point" key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="estimator-card" aria-label="Sample monthly rent estimator">
        <div className="estimator-card__head">
          <h3>Sample Monthly Cost Breakdown</h3>
          <span className="badge badge--teal">Illustrative</span>
        </div>

        <div className="estimator-tabs" role="group" aria-label="Choose tier for cost breakdown">
          {SAMPLE_TIERS.map((t, i) => (
            <button
              key={t.label}
              type="button"
              className="filter-pill"
              aria-pressed={tierIdx === i}
              onClick={() => setTierIdx(i)}
            >
              {t.label}
            </button>
          ))}
          <button
            type="button"
            className="filter-pill"
            aria-pressed={geyser}
            onClick={() => setGeyser((v) => !v)}
          >
            Winter Geyser: {geyser ? "Yes" : "No"}
          </button>
        </div>

        <div className="estimator-rows">
          <div className="estimator-row">
            <span>Fixed Monthly Room Rent ({selected.label})</span>
            <strong className="tnum">
              PKR {selected.rent.toLocaleString("en-PK")}
            </strong>
          </div>
          <div className="estimator-row">
            <span>Metered Electricity &amp; AC (sample usage)</span>
            <strong className="tnum">
              PKR {meteredSample.toLocaleString("en-PK")}
            </strong>
          </div>
          <div className="estimator-row">
            <span>Optional Winter Geyser</span>
            <strong className="tnum">
              {geyser ? `PKR ${geyserCharge.toLocaleString("en-PK")}` : "PKR 0"}
            </strong>
          </div>
          <div className="estimator-row">
            <span>One-Time Refundable Security Deposit</span>
            <strong className="tnum">
              PKR {selected.rent.toLocaleString("en-PK")}
            </strong>
          </div>
        </div>

        <div className="estimator-total">
          <span>Estimated Monthly Total</span>
          <strong className="tnum">PKR {total.toLocaleString("en-PK")}</strong>
        </div>

        <p style={{ marginTop: "0.75rem", marginBottom: 0, fontSize: "0.82rem", color: "var(--ink-muted)" }}>
          Actual electricity &amp; AC charges depend on your room&rsquo;s sub-meter
          reading each month. Portal login is provided at admission.
        </p>
      </div>
    </div>
  );
}
