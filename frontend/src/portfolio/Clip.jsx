import { useState } from "react";

const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Plays like a GIF: silent, looping, no controls. Grows on hover, or on tap and Enter.
export default function Clip({ src, poster, title }) {
  const [big, setBig] = useState(false);
  return (
    <button type="button" className={big ? "clip big" : "clip"} aria-pressed={big} aria-label={`Enlarge ${title} gameplay`} onClick={() => setBig(!big)}>
      {calm ? <img src={poster} alt="" /> : <video src={src} poster={poster} muted loop playsInline autoPlay disablePictureInPicture />}
    </button>
  );
}
