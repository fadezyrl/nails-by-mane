import { openingHours } from "../content/site";

export function Hours() {
  return (
    <section id="hours" className="wrap">
      <div className="hrs">
        <h2 className="rv">
          Opening <em>hours.</em>
        </h2>
        <div className="rv">
          <dl>
            {openingHours.map((entry) => (
              <div key={entry.day}>
                <dt>{entry.day}</dt>
                <dd>{entry.hours}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
