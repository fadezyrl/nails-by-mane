"use client";

import {
  instagramHandle,
  instagramUrl,
  phoneDisplay,
  phoneHref,
  studioAddress,
  studioMapsUrl,
  whatsappUrl,
} from "../content/site";
import { useLanguage } from "./LanguageProvider";

export function Booking() {
  const { t } = useLanguage();

  return (
    <section id="book" className="bk wrap">
      <span className="lab kicker">{t.bookingKicker}</span>
      <h2 className="rv">
        {t.bookingTitleBefore}
        <em>{t.bookingTitleEm}</em>
      </h2>
      <a
        className="cta lab"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        {t.bookingCta}
      </a>
      <div className="grid">
        <div>
          <span className="lab">{t.bookingInstagram}</span>
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
            {instagramHandle}
          </a>
        </div>
        <div>
          <span className="lab">{t.bookingPhone}</span>
          <a href={phoneHref}>{phoneDisplay}</a>
        </div>
        <div>
          <span className="lab">{t.bookingStudio}</span>
          <a href={studioMapsUrl} target="_blank" rel="noopener noreferrer">
            {studioAddress}
          </a>
        </div>
      </div>
    </section>
  );
}
