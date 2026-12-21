import { experienceSteps } from "../content/site";

export function Experience() {
  return (
    <section className="exp wrap">
      <h2 className="rv">
        A little time, <em>entirely</em> yours.
      </h2>
      <div className="col rv">
        <p>Unhurried, personal and exact.</p>
        <span className="lab">The experience</span>
      </div>
      <ol className="rv">
        {experienceSteps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </section>
  );
}
