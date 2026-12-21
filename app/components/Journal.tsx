import { journalFeatured, journalMore } from "../content/site";
import { PhotoSlot } from "./PhotoSlot";

export function Journal() {
  return (
    <section id="journal" className="wrap">
      <div className="jr-h">
        <h2 className="rv">
          A collection of <em>little</em> masterpieces.
        </h2>
        <span className="lab">The nail journal</span>
      </div>
      <div className="jr">
        {journalFeatured.map((photo) => (
          <PhotoSlot
            key={photo.src}
            className={photo.className}
            src={photo.src}
            alt={photo.alt}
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
            alt={photo.alt}
            sizes="(max-width: 700px) 50vw, 33vw"
            reveal
          />
        ))}
      </div>
    </section>
  );
}
