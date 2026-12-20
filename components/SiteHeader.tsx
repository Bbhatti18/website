"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GOOGLE_RATING,
  HOURS,
  NAV_LINKS,
  PHONE_DISPLAY,
  telLink,
  waLink,
} from "@/lib/hostel";
import { Wordmark } from "@/components/Wordmark";
import { WhatsAppIcon } from "@/components/icons";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="top-strip">
        <div className="shell top-strip__inner">
          <div className="top-strip__group">
            <span>6-C Faisal Garden, Opp. UMT Lahore</span>
            <span className="top-strip__hide-sm">
              Access {HOURS.access} &middot; Quiet Hours {HOURS.quiet}
            </span>
          </div>
          <div className="top-strip__group">
            <span>
              &#9733; {GOOGLE_RATING.score} ({GOOGLE_RATING.count} Google Reviews)
            </span>
            <a href={telLink()}>Call {PHONE_DISPLAY}</a>
          </div>
        </div>
      </div>

      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="shell site-header__inner">
          <Link
            href="/"
            className="site-header__brand"
            aria-label="Al Riwaaq Girls Hostel home"
          >
            <Wordmark />
          </Link>

          <nav className="site-nav" aria-label="Primary">
            <ul>
              {NAV_LINKS.map((l) => {
                const basePath = l.href.split("#")[0] || "/";
                const active = l.href.startsWith("/#")
                  ? false
                  : pathname === basePath;
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className={active ? "is-active" : undefined}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="site-header__actions">
            <a
              className="btn btn--outline btn--small"
              href={waLink("Assalam-o-alaikum, I'd like to ask about room availability.")}
            >
              <WhatsAppIcon size={15} />
              WhatsApp
            </a>
            <Link className="btn btn--primary btn--small" href="/#apply">
              Book a Visit
            </Link>
          </div>

          <button
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true" data-open={open} />
          </button>
        </div>

        <div id="mobile-menu" className="mobile-menu" hidden={!open}>
          <nav aria-label="Mobile">
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setOpen(false)}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mobile-menu__actions">
            <a
              className="btn btn--outline"
              href={waLink("Assalam-o-alaikum, I'd like to ask about room availability.")}
            >
              WhatsApp {PHONE_DISPLAY}
            </a>
            <Link
              className="btn btn--primary"
              href="/#apply"
              onClick={() => setOpen(false)}
            >
              Book a Visit / Apply
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
