import { heroPhoto } from "../content/site";
import { PhotoSlot } from "./PhotoSlot";

export function Hero() {
  return (
    <header className="hero wrap" id="top">
      <h1>
        <span className="rv in">Beauty,</span>
        <i className="rv in">down to every</i>
        <span className="rv in">detail.</span>
      </h1>
      <PhotoSlot
        src={heroPhoto.src}
        alt={heroPhoto.alt}
        sizes="(max-width: 700px) 82vw, 50vw"
        preload
      />
      <div className="meta rv in">
        <span className="lab">Nails by Mane</span>
        <p>
          Thoughtfully crafted nail experiences, where precision meets personal
          expression.
        </p>
        <a className="cta lab" href="#philosophy">
          Discover the experience
        </a>
      </div>
    </header>
  );
}
