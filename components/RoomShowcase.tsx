"use client";

import { useState } from "react";
import { ROOM_TIERS } from "@/lib/hostel";
import { RoomCard } from "@/components/RoomCard";

export function RoomShowcase() {
  const [filter, setFilter] = useState("all");

  const visible =
    filter === "all"
      ? ROOM_TIERS
      : ROOM_TIERS.filter((t) => t.slug === filter);

  function selectTier(tierShortName: string) {
    window.dispatchEvent(
      new CustomEvent("ugh:select-tier", { detail: { tier: tierShortName } }),
    );
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div>
      <div className="section-head">
        <div className="section-head__copy">
          <span className="eyebrow">Rooms &amp; Monthly Rent</span>
          <h2 id="rooms-h">Choose the room setup that fits your budget</h2>
          <p className="lead">
            All rooms share the same security, warden supervision, backup
            power, and digital portal access.
          </p>
        </div>

        <div className="filter-pills" role="group" aria-label="Filter rooms">
          <button
            type="button"
            className="filter-pill"
            aria-pressed={filter === "all"}
            onClick={() => setFilter("all")}
          >
            All Rooms
          </button>
          {ROOM_TIERS.map((t) => (
            <button
              key={t.slug}
              type="button"
              className="filter-pill"
              aria-pressed={filter === t.slug}
              onClick={() => setFilter(t.slug)}
            >
              {t.shortName}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`rooms-grid${visible.length === 1 ? " rooms-grid--one" : ""}`}
      >
        {visible.map((tier) => (
          <RoomCard
            key={tier.slug}
            tier={tier}
            featured={tier.popular}
            onSelectTier={selectTier}
          />
        ))}
      </div>
    </div>
  );
}
