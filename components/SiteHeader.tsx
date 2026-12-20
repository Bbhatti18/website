"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, PHONE_DISPLAY, waLink } from "@/lib/hostel";
import { Wordmark } from "@/components/Wordmark";
import { ThemeToggle } from "@/components/ThemeToggle";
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
              const isExternal = "external" in l && l.external;
              const basePath = l.href.split("#")[0] || "/";
              const active = !isExternal && pathname === basePath;
              return (
                <li key={l.href}>
                  {isExternal ? (
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {l.label}
                    </a>
                  ) : (
                    <Link
                      href={l.href}
                      className={active ? "is-active" : undefined}
                    >
                      {l.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="site-header__actions">
          <ThemeToggle />
          <a
            className="btn btn--outline btn--small"
            href={waLink(
              "Assalam-o-alaikum, I'd like to inquire about Al Riwaaq Girls Hostel.",
            )}
          >
            <WhatsAppIcon size={15} />
            WhatsApp
          </a>
          <Link className="btn btn--primary btn--small" href="/#apply">
            Book a Visit
          </Link>
        </div>

        <div className="site-header__mobile-controls">
          <ThemeToggle />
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
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            {NAV_LINKS.map((l) => {
              const isExternal = "external" in l && l.external;
              return (
                <li key={l.href}>
                  {isExternal ? (
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                    >
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href} onClick={() => setOpen(false)}>
                      {l.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="mobile-menu__actions">
          <a
            className="btn btn--outline"
            href={waLink(
              "Assalam-o-alaikum, I'd like to inquire about Al Riwaaq Girls Hostel.",
            )}
          >
            WhatsApp {PHONE_DISPLAY}
          </a>
          <Link
            className="btn btn--primary"
            href="/#apply"
            onClick={() => setOpen(false)}
          >
            Book a Visit
          </Link>
        </div>
      </div>
    </header>
  );
}
