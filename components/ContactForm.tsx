"use client";

import { useState, type FormEvent } from "react";
import { waLink } from "@/lib/hostel";
import { WhatsAppIcon } from "@/components/icons";

type Fields = {
  name: string;
  phone: string;
  org: string;
  kind: string;
};

const INITIAL: Fields = {
  name: "",
  phone: "",
  org: "",
  kind: "Visit",
};

export function ContactForm() {
  const [f, setF] = useState<Fields>(INITIAL);

  const set =
    (k: keyof Fields) =>
    (e: React.ChangeEvent<HTMLInputElement>) =>
      setF((prev) => ({ ...prev, [k]: e.target.value }));

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const lines = [
      "New inquiry - Al Riwaaq Girls Hostel",
      `Name: ${f.name}`,
      `Phone/WhatsApp: ${f.phone}`,
      f.org ? `University/Workplace: ${f.org}` : "",
      `Type: ${f.kind === "Visit" ? "Book a Visit" : "General Inquiry"}`,
    ].filter(Boolean);

    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form__grid">
        <label className="field">
          <span>Full Name *</span>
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
                  {kind === "Visit" ? "Book a Visit" : "Ask a Question"}
                </span>
              </label>
            ))}
          </span>
        </fieldset>
      </div>

      <p className="form__note">
        Submitting opens WhatsApp with your message ready to send.
      </p>

      <button type="submit" className="btn btn--coral btn--block">
        <WhatsAppIcon size={17} />
        Continue on WhatsApp
      </button>
    </form>
  );
}
