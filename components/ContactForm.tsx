"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ROOM_TIERS, waLink } from "@/lib/hostel";
import { WhatsAppIcon } from "@/components/icons";

type Fields = {
  name: string;
  phone: string;
  org: string;
  tier: string;
  moveIn: string;
  kind: string;
};

const INITIAL: Fields = {
  name: "",
  phone: "",
  org: "",
  tier: "2-Sharing",
  moveIn: "",
  kind: "Visit",
};

export function ContactForm() {
  const [f, setF] = useState<Fields>(INITIAL);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tierParam = params.get("tier");
    if (tierParam) {
      setF((prev) => ({ ...prev, tier: tierParam }));
    }

    const onSelectTier = (e: Event) => {
      const detail = (e as CustomEvent<string | { tier?: string; moveIn?: string }>).detail;
      if (typeof detail === "string") {
        setF((prev) => ({ ...prev, tier: detail }));
      } else if (detail && typeof detail === "object") {
        setF((prev) => ({
          ...prev,
          ...(detail.tier ? { tier: detail.tier } : {}),
          ...(detail.moveIn ? { moveIn: detail.moveIn } : {}),
        }));
      }
    };

    window.addEventListener("ugh:select-tier", onSelectTier);
    return () => window.removeEventListener("ugh:select-tier", onSelectTier);
  }, []);

  const set =
    (k: keyof Fields) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) =>
      setF((prev) => ({ ...prev, [k]: e.target.value }));

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const lines = [
      "New inquiry - Al Riwaaq Girls Hostel",
      `Name: ${f.name}`,
      `Phone/WhatsApp: ${f.phone}`,
      f.org ? `University/Workplace: ${f.org}` : "",
      `Preferred room: ${f.tier}`,
      f.moveIn ? `Move-in month: ${f.moveIn}` : "",
      `Type: ${f.kind}`,
    ].filter(Boolean);

    const href = waLink(lines.join("\n"));
    window.open(href, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form__grid">
        <label className="field">
          <span>Student / Resident Name *</span>
          <input
            required
            autoComplete="name"
            value={f.name}
            onChange={set("name")}
            placeholder="Your full name"
          />
        </label>

        <label className="field">
          <span>Phone / WhatsApp *</span>
          <input
            required
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={f.phone}
            onChange={set("phone")}
            placeholder="03XX XXXXXXX"
          />
        </label>

        <label className="field field--full">
          <span>University / Workplace</span>
          <input
            value={f.org}
            onChange={set("org")}
            placeholder="e.g. UMT Lahore or workplace"
          />
        </label>

        <label className="field">
          <span>Preferred Room *</span>
          <select required value={f.tier} onChange={set("tier")}>
            {ROOM_TIERS.map((t) => (
              <option key={t.slug} value={t.shortName}>
                {t.name} ({t.shortName})
              </option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </label>

        <label className="field">
          <span>Move-In Month</span>
          <input type="month" value={f.moveIn} onChange={set("moveIn")} />
        </label>

        <fieldset className="field field--inline field--full">
          <legend>I want to *</legend>
          <span className="field__options">
            {["Visit", "Inquiry"].map((kind) => (
              <label className="pill" key={kind}>
                <input
                  type="radio"
                  name="kind"
                  value={kind}
                  checked={f.kind === kind}
                  onChange={set("kind")}
                />
                <span>
                  {kind === "Visit" ? "Book a Visit" : "Check Availability"}
                </span>
              </label>
            ))}
          </span>
        </fieldset>
      </div>

      <p className="form__note">
        Submitting opens WhatsApp with your details filled in so we can reply
        right away with room availability and tour timings.
      </p>

      <button type="submit" className="btn btn--coral btn--block">
        <WhatsAppIcon size={17} />
        Send Inquiry on WhatsApp
      </button>
    </form>
  );
}
