import { services } from "../content/site";

export function Services() {
  return (
    <section id="services" className="svc wrap">
      <span className="lab">The art of nails</span>
      <h2 className="rv">
        Your style, <em>beautifully</em> defined.
      </h2>
      <div className="list rv">
        {services.map((service) => (
          <a key={service.number} href="#book">
            <span className="lab">{service.number}</span>
            <h3>{service.name}</h3>
            <small>{service.detail}</small>
          </a>
        ))}
      </div>
    </section>
  );
}
