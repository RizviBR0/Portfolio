import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useMarquee } from "../utils/useMarquee";
import { ImageViewer } from "./Gallery";
import { useGallery } from "../utils/useGallery";
import { Reveal } from "./Reveal";
import type { GalleryItem } from "../types/project";

const assets = import.meta.glob<string>("../assets/projects/*.webp", { eager: true, import: "default" });
const studies: GalleryItem[] = [
  [12, "Habit tracker"],
  [4, "Cloud hosting"],
  [6, "Health coaching"],
  [16, "Time tracking"],
  [7, "Restaurant menu"],
  [14, "File manager"],
  [3, "Video testimonials"],
  [15, "Habit tracker in blue"],
  [13, "Website builder"],
  [9, "Woff Space, early concept"],
  [11, "Bookmark manager"],
  [17, "VPN subscription"],
].map(([id, name]) => ({ src: assets[`../assets/projects/${id}.webp`], alt: String(name) }));

export function DesignArchive() {
  const gallery = useGallery(studies);
  const { track, paused, toggle, advance } = useMarquee();

  return (
    <section className="archive" id="designs" aria-labelledby="archive-title">
      <div className="archive-heading">
        <Reveal><h2 id="archive-title">Design <em>archive</em></h2></Reveal>
        <div className="gallery-controls">
          <button type="button" onClick={toggle} aria-label={paused ? "Play design marquee" : "Pause design marquee"}>
            {paused ? <Play size={16} fill="currentColor" aria-hidden /> : <Pause size={16} fill="currentColor" aria-hidden />}
          </button>
          <button type="button" onClick={() => advance.current(-1)} aria-label="Previous designs">
            <ArrowLeft size={21} aria-hidden />
          </button>
          <button type="button" onClick={() => advance.current(1)} aria-label="Next designs">
            <ArrowRight size={21} aria-hidden />
          </button>
        </div>
      </div>
      <div className="study-window">
        <div ref={track} className="study-strip">
          {studies.map(({ src, alt }, i) => (
            <button type="button" key={src} aria-label={`View ${alt}`} aria-haspopup="dialog"
              onClick={() => gallery.show(i)}>
              <img src={src} alt={alt} loading="lazy" draggable="false" />
            </button>
          ))}
        </div>
      </div>
      <ImageViewer gallery={gallery} title="Design archive" caption={gallery.current.alt} />
    </section>
  );
}
