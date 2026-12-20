"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { GOOGLE_RATING, PORTAL_URL } from "@/lib/hostel";
import { WalkthroughModal } from "@/components/WalkthroughModal";
import { PlayIcon } from "@/components/icons";

export function HeroSection() {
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
            aria-hidden="true"
            tabIndex={-1}
          >
            <source src="/media/hero.mp4?v=2" type="video/mp4" />
          </video>

          <div className="hero__scrim" aria-hidden="true" />
          <div className="hero__vignette" aria-hidden="true" />

          <div className="shell hero__inner">
            <div className="hero__copy">
              <img
                src="/logo.png"
                alt="Al Riwaaq Girls Hostel emblem"
                width={76}
                height={76}
                className="hero__emblem"
              />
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
                Al Riwaaq Girls Hostel, opposite UMT Lahore.
              </h1>

              <p className="hero__sub">
                A quiet, supervised residence for female students and working
                women at 6-C Faisal Garden.
              </p>

              <div className="hero__actions">
                <Link href="#apply" className="btn btn--coral">
                  Book a Visit
                </Link>
                <a
                  href={PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline-light"
                >
                  Resident Portal
                </a>
              </div>
            </div>

            <div className="hero__controls" aria-label="Tour video controls">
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
                className="hero__ctrl"
                onClick={() => setReelOpen(true)}
              >
                Watch full tour
              </button>
            </div>
          </div>
        </div>
      </section>

      <WalkthroughModal open={reelOpen} onClose={() => setReelOpen(false)} />
    </>
  );
}
