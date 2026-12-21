"use client";

import { localizedAlt } from "../content/copy";
import { heroPhoto } from "../content/site";
import { useLanguage } from "./LanguageProvider";
import { PhotoSlot } from "./PhotoSlot";

export function Hero() {
  const { locale, t } = useLanguage();

  return (
    <header className="hero wrap" id="top">
      <h1>
        <span className="rv in">{t.heroLine1}</span>
        <i className="rv in">{t.heroLine2}</i>
        <span className="rv in">{t.heroLine3}</span>
      </h1>
      <PhotoSlot
        src={heroPhoto.src}
        alt={localizedAlt(locale, heroPhoto.src, heroPhoto.alt)}
        sizes="(max-width: 700px) 82vw, 50vw"
        preload
      />
      <div className="meta rv in">
        <span className="lab">{t.heroKicker}</span>
        <p>{t.heroBody}</p>
        <a className="cta lab" href="#philosophy">
          {t.heroCta}
        </a>
      </div>
    </header>
  );
}
