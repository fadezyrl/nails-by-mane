"use client";

import { useLanguage } from "./LanguageProvider";

export function Experience() {
  const { t } = useLanguage();

  return (
    <section className="exp wrap">
      <h2 className="rv">
        {t.experienceTitleBefore}
        <em>{t.experienceTitleEm}</em>
        {t.experienceTitleAfter}
      </h2>
      <div className="col rv">
        <p>{t.experienceLead}</p>
        <span className="lab">{t.experienceKicker}</span>
      </div>
      <ol className="rv">
        {t.experienceSteps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </section>
  );
}
