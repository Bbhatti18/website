"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  GOOGLE_RATING,
  PHONE_DISPLAY,
  ROOM_TIERS,
  telLink,
} from "@/lib/hostel";
import { WalkthroughModal } from "@/components/WalkthroughModal";
import { PlayIcon } from "@/components/icons";

export function HeroSection() {
  const [tier, setTier] = useState("2-Sharing");
  const [moveIn, setMoveIn] = useState("");
  const [reelOpen, setReelOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReducedMotion(mq.matches);
      if (mq.matches && videoRef.current) {
        videoRef.current.pause();
        setPaused(true);
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    window.dispatchEvent(
      new CustomEvent("ugh:select-tier", { detail: { tier, moveIn } }),
    );
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
  }

  function togglePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  }

  function toggleMute() {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  }

  return (
    <>
      <section className="hero hero--cine">
        <div className="hero__stage">
          <video
            ref={videoRef}
            className="hero__bg"
            autoPlay={!reducedMotion}
            muted={muted}
            loop
            playsInline
            preload="metadata"
            poster="/images/real/exterior.jpg"
            aria-hidden="true"
            tabIndex={-1}
          >
            <source src="/media/hero.mp4" type="video/mp4" />
          </video>

          <div className="hero__scrim" aria-hidden="true" />
          <div className="hero__vignette" aria-hidden="true" />
          <div className="hero__grain" aria-hidden="true" />

          <div className="hero__brackets" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>

          <div className="shell hero__inner">
            <div className="hero__copy">
              <div className="hero__rating">
                <span className="hero__stars" aria-hidden="true">
                  &#9733;&#9733;&#9733;&#9733;&#9733;
                </span>
                <span>
                  {GOOGLE_RATING.score} ({GOOGLE_RATING.count} Google Reviews)
                  &middot; Female-Only Residence
                </span>
              </div>

              <h1 className="hero__title">
                Al Riwaaq Girls Hostel: a safe, comfortable home opposite UMT Lahore.
              </h1>

              <p className="hero__sub">
                Furnished 3–5 bed shared rooms, 2-sharing attached-bath rooms,
                and private single AC rooms from{" "}
                <strong className="tnum">PKR 13,000/month</strong> &mdash; with
                controlled 8 AM–10 PM entry, 10 PM quiet hours, 24/7 generator,
                and transparent digital billing.
              </p>

              <form
                className="search-bar"
                onSubmit={handleSearch}
                aria-label="Quick room availability search"
              >
                <div className="search-bar__field">
                  <label htmlFor="hero-room-tier">Room Type</label>
                  <select
                    id="hero-room-tier"
                    value={tier}
                    onChange={(e) => setTier(e.target.value)}
                  >
                    {ROOM_TIERS.map((t) => (
                      <option key={t.slug} value={t.shortName}>
                        {t.name} (PKR {(t.priceFrom / 1000).toFixed(0)}k+)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="search-bar__field">
                  <label htmlFor="hero-move-in">Move-In Month</label>
                  <input
                    id="hero-move-in"
                    type="month"
                    value={moveIn}
                    onChange={(e) => setMoveIn(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn--coral">
                  Check Availability
                </button>
              </form>

              <div className="hero__sublinks">
                <span>
                  Call / WhatsApp:{" "}
                  <a href={telLink()}>
                    <strong>{PHONE_DISPLAY}</strong>
                  </a>
                </span>
                <span aria-hidden="true">&middot;</span>
                <a href="#rooms">Compare room rates</a>
                <span aria-hidden="true">&middot;</span>
                <a href="#gallery">See hostel photos</a>
              </div>
            </div>

            <div className="hero__deck">
              <div className="hero__strip" aria-label="Photo quick links">
                <a href="#gallery" className="hero-thumb">
                  <span className="hero-thumb__img">
                    <Image
                      src="/images/real/exterior.jpg"
                      alt="Al Riwaaq Girls Hostel exterior at 6-C Faisal Garden"
                      width={960}
                      height={960}
                      priority
                      sizes="(max-width: 960px) 30vw, 9vw"
                    />
                  </span>
                  <span>Hostel Building</span>
                </a>

                <a
                  href="#rooms"
                  className="hero-thumb"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent("ugh:select-tier", {
                        detail: { tier: "2-Sharing" },
                      }),
                    );
                  }}
                >
                  <span className="hero-thumb__img">
                    <Image
                      src="/images/real/room-bath-2024.jpg"
                      alt="2-sharing room with attached bathroom"
                      width={540}
                      height={470}
                      loading="eager"
                      sizes="(max-width: 960px) 30vw, 9vw"
                    />
                  </span>
                  <span>2-Sharing + Bath</span>
                </a>

                <a
                  href="#rooms"
                  className="hero-thumb"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent("ugh:select-tier", {
                        detail: { tier: "Single Private" },
                      }),
                    );
                  }}
                >
                  <span className="hero-thumb__img">
                    <Image
                      src="/images/real/single-room.jpg"
                      alt="Single private room with split AC"
                      width={442}
                      height={484}
                      loading="eager"
                      sizes="(max-width: 960px) 30vw, 9vw"
                    />
                  </span>
                  <span>Single AC Room</span>
                </a>
              </div>

              <div className="hero__controls">
                <button
                  type="button"
                  className="hero__ctrl"
                  onClick={togglePlay}
                  aria-label={paused ? "Play tour video" : "Pause tour video"}
                >
                  {paused ? (
                    <>
                      <PlayIcon /> Play
                    </>
                  ) : (
                    "Pause"
                  )}
                </button>
                <button
                  type="button"
                  className="hero__ctrl"
                  onClick={toggleMute}
                  aria-label={muted ? "Unmute tour video" : "Mute tour video"}
                >
                  {muted ? "Sound on" : "Mute"}
                </button>
                <button
                  type="button"
                  className="hero__ctrl hero__ctrl--accent"
                  onClick={() => setReelOpen(true)}
                >
                  Watch full tour
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WalkthroughModal open={reelOpen} onClose={() => setReelOpen(false)} />
    </>
  );
}
