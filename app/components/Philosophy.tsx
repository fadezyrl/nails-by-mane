import { philosophyPhotos } from "../content/site";
import { PhotoSlot } from "./PhotoSlot";

export function Philosophy() {
  return (
    <section id="philosophy" className="wrap">
      <div className="phil">
        <PhotoSlot
          src={philosophyPhotos.portrait.src}
          alt={philosophyPhotos.portrait.alt}
          sizes="(max-width: 800px) 78vw, 33vw"
          reveal
        />
        <div className="tx rv">
          <span className="lab">The Mane philosophy</span>
          <h2>
            An eye for <em>every</em> detail.
          </h2>
          <p>
            Nails are the smallest canvas and the most personal one. Each set
            begins with listening, then care, then precision.
          </p>
          <p>
            Attention to detail, a steady hand and room for individual
            expression: that is the whole idea.
          </p>
        </div>
        <PhotoSlot
          className="sm"
          src={philosophyPhotos.detail.src}
          alt={philosophyPhotos.detail.alt}
          sizes="(max-width: 800px) 45vw, 25vw"
          reveal
        />
      </div>
    </section>
  );
}
