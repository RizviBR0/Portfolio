import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useMarquee } from "../utils/useMarquee";
import { ImageViewer } from "./Gallery";
import { useGallery } from "../utils/useGallery";
import { Reveal } from "./Reveal";
import type { GalleryItem } from "../types/project";
import habitTracker from "../assets/projects/12.webp";
import cloudHosting from "../assets/projects/4.webp";
import healthCoaching from "../assets/projects/6.webp";
import timeTracking from "../assets/projects/16.webp";
import restaurantMenu from "../assets/projects/7.webp";
import fileManager from "../assets/projects/14.webp";
import videoTestimonials from "../assets/projects/3.webp";
import blueHabitTracker from "../assets/projects/15.webp";
import websiteBuilder from "../assets/projects/13.webp";
import woffSpace from "../assets/projects/9.webp";
import bookmarkManager from "../assets/projects/11.webp";
import vpnSubscription from "../assets/projects/17.webp";

const studies: GalleryItem[] = [
  { src: habitTracker, alt: "Habit tracker" },
  { src: cloudHosting, alt: "Cloud hosting" },
  { src: healthCoaching, alt: "Health coaching" },
  { src: timeTracking, alt: "Time tracking" },
  { src: restaurantMenu, alt: "Restaurant menu" },
  { src: fileManager, alt: "File manager" },
  { src: videoTestimonials, alt: "Video testimonials" },
  { src: blueHabitTracker, alt: "Habit tracker in blue" },
  { src: websiteBuilder, alt: "Website builder" },
  { src: woffSpace, alt: "Woff Space, early concept" },
  { src: bookmarkManager, alt: "Bookmark manager" },
  { src: vpnSubscription, alt: "VPN subscription" },
];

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
