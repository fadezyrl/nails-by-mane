"use client";

import { services } from "../content/site";
import { useLanguage } from "./LanguageProvider";

export function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="svc wrap">
      <span className="lab">{t.servicesKicker}</span>
      <h2 className="rv">
        {t.servicesTitleBefore}
        <em>{t.servicesTitleEm}</em>
        {t.servicesTitleAfter}
      </h2>
      <div className="list rv">
        {services.map((service) => {
          const item = t.services[service.number];

          if (!item) {
            return null;
          }

          return (
            <a key={service.number} href="#book">
              <span className="lab">{service.number}</span>
              <h3>{item.name}</h3>
              <small>{item.detail}</small>
            </a>
          );
        })}
      </div>
    </section>
  );
}
