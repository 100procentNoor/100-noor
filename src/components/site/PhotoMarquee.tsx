import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { photos } from "./photos";
import { marqueePhotos } from "./marqueePhotos";

const items = [
  { src: photos.feest, alt: "Knutselen op een feest" },
  { src: photos.bloemen, alt: "Bloemengrime" },
  { src: photos.thema, alt: "Prinsessenfeest" },
  { src: photos.tafel, alt: "Knutseltafel in de tuin" },
  { src: photos.eenhoorn, alt: "Eenhoorngrime" },
  { src: photos.maat, alt: "Samen knutselen" },
  { src: photos.skelet, alt: "Skeletgrime" },
  { src: photos.vlinder, alt: "Vlindergrime" },
  ...marqueePhotos.map((src) => ({ src, alt: "Foto van een feestje of workshop van 100%Noor" })),
];

/** Bewegende fotobalk met pauzeknop. Start niet bij bezoekers die minder beweging willen. */
export function PhotoMarquee() {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <section aria-label="Foto's van feestjes en workshops" className="mt-24">
      <div className="mx-auto mb-6 flex max-w-6xl items-center justify-between gap-4 px-5">
        <h2 className="text-4xl">Een kijkje achter de schermen</h2>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-yellow px-4 py-2 text-sm font-bold text-primary"
        >
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          {playing ? "Pauzeer foto's" : "Speel foto's af"}
        </button>
      </div>
      <div className="overflow-hidden">
        <ul className="marquee flex w-max gap-5" style={{ animationPlayState: playing ? "running" : "paused" }}>
          {[...items, ...items].map((it, i) => (
            <li key={i} aria-hidden={i >= items.length} className="h-64 w-52 shrink-0 overflow-hidden rounded-[1.5rem] md:h-80 md:w-64">
              <img src={it.src} alt={i >= items.length ? "" : it.alt} loading="lazy" className="size-full object-cover" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
