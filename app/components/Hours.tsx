"use client";

import { openingHours } from "../content/site";
import { useLanguage } from "./LanguageProvider";

export function Hours() {
  const { t } = useLanguage();

  return (
    <section id="hours" className="wrap">
      <div className="hrs">
        <h2 className="rv">
          {t.hoursTitleBefore}
          <em>{t.hoursTitleEm}</em>
        </h2>
        <div className="rv">
          <dl>
            {openingHours.map((entry, index) => (
              <div key={t.hoursDays[index]}>
                <dt>{t.hoursDays[index]}</dt>
                <dd>{entry.hours ?? t.hoursClosed}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
