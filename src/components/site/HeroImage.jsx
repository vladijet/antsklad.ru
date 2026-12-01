import { useState } from "react";

const WIDTHS = [640, 1024, 1440, 1920, 2560];

const heroUrl = (w) => `/images/hero-${w}.jpg`;

// Static hero background: plain <img> so the browser preload scanner in
// index.html can start the download before React mounts.
export default function HeroImage() {
  const [loaded, setLoaded] = useState(false);
  return (
    <img
      src={heroUrl(1440)}
      srcSet={WIDTHS.map((w) => `${heroUrl(w)} ${w}w`).join(", ")}
      sizes="100vw"
      alt=""
      loading="eager"
      fetchPriority="high"
      decoding="async"
      onLoad={() => setLoaded(true)}
      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}