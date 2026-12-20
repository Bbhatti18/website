"use client";

import { useEffect } from "react";

export function WalkthroughModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="walkthrough-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-card__head">
          <span id="walkthrough-modal-title" className="modal-card__title">
            Residence Walkthrough Reel
          </span>
          <button
            type="button"
            className="modal-card__close"
            onClick={onClose}
            aria-label="Close walkthrough video"
          >
            &times;
          </button>
        </div>
        <video
          className="modal-card__video"
          controls
          autoPlay
          playsInline
          preload="metadata"
        >
          <source src="/media/hero.mp4?v=2" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
