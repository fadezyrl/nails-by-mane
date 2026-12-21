"use client";

import { useEffect, useRef, useState } from "react";
import { locales } from "../content/copy";
import { navLinks } from "../content/site";
import { BrandLogo } from "./BrandLogo";
import { useLanguage } from "./LanguageProvider";

const desktopNavQuery = "(min-width: 960px)";

export function SiteNav() {
  const { locale, setLocale, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      if (menuOpen || currentY < 24) {
        setNavHidden(false);
      } else if (delta > 8) {
        setNavHidden(true);
      } else if (delta < -8) {
        setNavHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    const media = window.matchMedia(desktopNavQuery);

    const closeOnDesktop = () => {
      if (media.matches) {
        setMenuOpen(false);
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    media.addEventListener("change", closeOnDesktop);
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      media.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const navClassName = [menuOpen ? "open" : "", navHidden ? "is-hidden" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <nav className={navClassName || undefined} inert={navHidden || undefined}>
      <a className="logo" href="#top" aria-label={t.navHome} onClick={closeMenu}>
        <BrandLogo />
      </a>
      <div className="nav-end">
        <div className="nav-panel" id="site-menu">
          {navLinks.map((link) => (
            <a
              key={link.href}
              className="lab"
              href={link.href}
              onClick={closeMenu}
            >
              {t[link.key]}
            </a>
          ))}
          <a className="lab book panel-book" href="#book" onClick={closeMenu}>
            {t.navBook}
          </a>
        </div>
        <div className="lang" role="group" aria-label={t.language}>
          {locales.map((code) => (
            <button
              key={code}
              type="button"
              className="lab"
              aria-pressed={locale === code}
              onClick={() => setLocale(code)}
            >
              {code}
            </button>
          ))}
        </div>
        <a className="lab book bar-book" href="#book" onClick={closeMenu}>
          {t.navBook}
        </a>
        <button
          type="button"
          className="lab menu-btn"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? t.navClose : t.navMenu}
        </button>
      </div>
    </nav>
  );
}
