import { signaturePhotos, signatureTags } from "../content/site";
import { PhotoSlot } from "./PhotoSlot";

export function Signature() {
  return (
    <section className="sig wrap">
      <h2 className="rv">
        Made to be <em>noticed.</em>
      </h2>
      <div className="tags lab">
        {signatureTags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <div className="row">
        <PhotoSlot
          className="wide"
          src={signaturePhotos.wide.src}
          alt={signaturePhotos.wide.alt}
          sizes="(max-width: 700px) 100vw, 55vw"
          reveal
        />
        <PhotoSlot
          className="tall"
          src={signaturePhotos.tall.src}
          alt={signaturePhotos.tall.alt}
          sizes="(max-width: 700px) 100vw, 40vw"
          reveal
        />
      </div>
    </section>
  );
}
