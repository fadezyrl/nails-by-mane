"use client";

import {
  instagramUrl,
  phoneDisplay,
  phoneHref,
  studioAddress,
} from "../content/site";
import { BrandLogo } from "./BrandLogo";
import { useLanguage } from "./LanguageProvider";

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="wrap">
      <BrandLogo variant="footer" />
      <p>
        <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        {" \u00a0·\u00a0 "}
        <a href={phoneHref}>{phoneDisplay}</a>
        {" \u00a0·\u00a0 "}
        <a href="#services">{t.footerServices}</a>
        {" \u00a0·\u00a0 "}
        <a href="#journal">{t.footerJournal}</a>
        {" \u00a0·\u00a0 "}
        <a href="#book">{t.footerBook}</a>
      </p>
      <p>{studioAddress}</p>
      <p>© 2026 MANE NAILS</p>
    </footer>
  );
}
