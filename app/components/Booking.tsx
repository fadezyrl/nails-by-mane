import { instagramHandle, instagramUrl } from "../content/site";

export function Booking() {
  return (
    <section id="book" className="bk wrap">
      <span className="lab kicker">Appointments</span>
      <h2 className="rv">
        Your next appointment <em>awaits.</em>
      </h2>
      <a
        className="cta lab"
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Book via Instagram
      </a>
      <div className="grid">
        <div>
          <span className="lab">Instagram</span>
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
            {instagramHandle}
          </a>
        </div>
        <div>
          <span className="lab">Phone / WhatsApp</span>
          To be confirmed
        </div>
        <div>
          <span className="lab">Studio</span>
          Location to be confirmed
        </div>
      </div>
    </section>
  );
}
