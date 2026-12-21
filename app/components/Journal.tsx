"use client";

import { localizedAlt } from "../content/copy";
import { journalFeatured, journalMore } from "../content/site";
import { useLanguage } from "./LanguageProvider";
import { PhotoSlot } from "./PhotoSlot";

export function Journal() {
  const { locale, t } = useLanguage();

  return (
    <section id="journal" className="wrap">
      <div className="jr-h">
        <h2 className="rv">
          {t.journalTitleBefore}
          <em>{t.journalTitleEm}</em>
          {t.journalTitleAfter}
        </h2>
        <span className="lab">{t.journalKicker}</span>
      </div>
      <div className="jr">
        {journalFeatured.map((photo) => (
          <PhotoSlot
            key={photo.src}
            className={photo.className}
            src={photo.src}
            alt={localizedAlt(locale, photo.src, photo.alt)}
            sizes="(max-width: 700px) 90vw, 50vw"
            reveal
          />
        ))}
      </div>
      <div className="jr-more">
        {journalMore.map((photo) => (
          <PhotoSlot
            key={photo.src}
            src={photo.src}
            alt={localizedAlt(locale, photo.src, photo.alt)}
            sizes="(max-width: 700px) 50vw, 33vw"
            reveal
          />
        ))}
      </div>
    </section>
  );
}
