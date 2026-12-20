"use client";

import Image from "next/image";
import Link from "next/link";
import { SECURITY_DEPOSIT, type RoomTier } from "@/lib/hostel";
import { Checkmark } from "@/components/icons";

export function RoomCard({
  tier,
  featured = false,
  onSelectTier,
}: {
  tier: RoomTier;
  featured?: boolean;
  onSelectTier?: (tierShortName: string) => void;
}) {
  function handleSelect(e: React.MouseEvent<HTMLAnchorElement>) {
    if (onSelectTier) {
      e.preventDefault();
      onSelectTier(tier.shortName);
      return;
    }
    if (typeof window !== "undefined" && document.getElementById("apply")) {
      e.preventDefault();
      window.dispatchEvent(
        new CustomEvent("ugh:select-tier", {
          detail: { tier: tier.shortName },
        }),
      );
      document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <article className={`room-card${featured ? " room-card--featured" : ""}`}>
      <div className="room-card__media">
        <Image
          src={tier.image}
          alt={tier.imageAlt}
          width={600}
          height={450}
          sizes="(max-width: 980px) 100vw, 33vw"
          priority={featured}
        />
        <span
          className={`room-card__flag badge ${
            tier.popular ? "badge--coral" : "badge--teal"
          }`}
        >
          {tier.badge}
        </span>
      </div>

      <div className="room-card__body">
        <h3>{tier.name}</h3>
        <p className="room-card__desc">{tier.description}</p>

        <ul className="room-card__features">
          {tier.features.map((ft) => (
            <li key={ft}>
              <Checkmark />
              <span>{ft}</span>
            </li>
          ))}
        </ul>

        <div className="room-card__price-row">
          <div className="room-card__price">
            <span className="room-card__amount tnum">
              PKR {tier.priceFrom.toLocaleString("en-PK")}
              {tier.priceTo ? ` – ${tier.priceTo.toLocaleString("en-PK")}` : ""}
            </span>
            <span className="room-card__per">/ month</span>
          </div>
          <p className="room-card__note">Deposit: {SECURITY_DEPOSIT}</p>
        </div>

        <div className="room-card__actions">
          <Link
            href={`/?tier=${encodeURIComponent(tier.shortName)}#apply`}
            className="btn btn--primary btn--small"
            onClick={handleSelect}
          >
            Check Availability
          </Link>
          <Link href="/rooms" className="btn btn--outline btn--small">
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
