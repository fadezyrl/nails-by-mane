"use client";

import { localizedAlt } from "../content/copy";
import { signaturePhotos } from "../content/site";
import { useLanguage } from "./LanguageProvider";
import { PhotoSlot } from "./PhotoSlot";

export function Signature() {
  const { locale, t } = useLanguage();

  return (
    <section className="sig wrap">
      <h2 className="rv">
        {t.signatureTitleBefore}
        <em>{t.signatureTitleEm}</em>
      </h2>
      <div className="tags lab">
        {t.signatureTags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <div className="row">
        <PhotoSlot
          className="wide"
          src={signaturePhotos.wide.src}
          alt={localizedAlt(
            locale,
            signaturePhotos.wide.src,
            signaturePhotos.wide.alt,
          )}
          sizes="(max-width: 700px) 100vw, 55vw"
          reveal
        />
        <PhotoSlot
          className="tall"
          src={signaturePhotos.tall.src}
          alt={localizedAlt(
            locale,
            signaturePhotos.tall.src,
            signaturePhotos.tall.alt,
          )}
          sizes="(max-width: 700px) 100vw, 40vw"
          reveal
        />
      </div>
    </section>
  );
}
