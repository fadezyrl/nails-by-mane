"use client";

import { localizedAlt } from "../content/copy";
import { philosophyPhotos } from "../content/site";
import { useLanguage } from "./LanguageProvider";
import { PhotoSlot } from "./PhotoSlot";

export function Philosophy() {
  const { locale, t } = useLanguage();

  return (
    <section id="philosophy" className="wrap">
      <div className="phil">
        <PhotoSlot
          src={philosophyPhotos.portrait.src}
          alt={localizedAlt(
            locale,
            philosophyPhotos.portrait.src,
            philosophyPhotos.portrait.alt,
          )}
          sizes="(max-width: 800px) 78vw, 33vw"
          reveal
        />
        <div className="tx rv">
          <span className="lab">{t.philosophyKicker}</span>
          <h2>
            {t.philosophyTitleBefore}
            <em>{t.philosophyTitleEm}</em>
            {t.philosophyTitleAfter}
          </h2>
          <p>{t.philosophyBody1}</p>
          <p>{t.philosophyBody2}</p>
        </div>
        <PhotoSlot
          className="sm"
          src={philosophyPhotos.detail.src}
          alt={localizedAlt(
            locale,
            philosophyPhotos.detail.src,
            philosophyPhotos.detail.alt,
          )}
          sizes="(max-width: 800px) 45vw, 25vw"
          reveal
        />
      </div>
    </section>
  );
}
