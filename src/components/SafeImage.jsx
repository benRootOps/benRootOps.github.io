import { useState } from "react";
import { asset } from "../utils/asset.js";

// Image qui ne casse pas l'affichage si le fichier est absent :
// affiche "fallback" (rien par défaut) et prévient le parent via onFail.
export default function SafeImage({ src, alt, className, onFail, fallback = null }) {
  const [failed, setFailed] = useState(false);
  if (failed) return fallback;
  return (
    <img
      src={asset(src)}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => {
        setFailed(true);
        if (onFail) onFail();
      }}
    />
  );
}