import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import type { GalleryItem } from "../types/project";
import { useGallery } from "../utils/useGallery";

type GalleryState = ReturnType<typeof useGallery>;

function Controls({ gallery, caption }: { gallery: GalleryState; caption?: string }) {
  return (
    <div className="gallery-controls">
      <button type="button" onClick={() => gallery.step(-1)} aria-label="Previous image"><ArrowLeft aria-hidden size={20} /></button>
      <span aria-live="polite">{caption ?? `${gallery.index + 1} / ${gallery.count}`}</span>
      <button type="button" onClick={() => gallery.step(1)} aria-label="Next image"><ArrowRight aria-hidden size={20} /></button>
    </div>
  );
}

export function ImageViewer({ gallery, title, caption }: {
  gallery: GalleryState;
  title: string;
  caption?: string;
}) {
  const { dialog, current, swipeEvents, onKeyDown } = gallery;
  return (
    <dialog ref={dialog} className="viewer" aria-label={title} onKeyDown={onKeyDown}
      onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}>
      <button className="close-button" type="button" aria-label="Close image" onClick={() => dialog.current?.close()}>
        <X aria-hidden size={20} />
      </button>
      <img {...swipeEvents} key={current.src} src={current.src} alt={current.alt} loading="lazy" />
      <Controls gallery={gallery} caption={caption} />
    </dialog>
  );
}

export function Gallery({ items, title, mobile = false }: {
  items: GalleryItem[];
  title: string;
  mobile?: boolean;
}) {
  const gallery = useGallery(items);
  const { index, current, step, show, onKeyDown, swipeEvents } = gallery;
  return (
    <>
      <div className={`gallery ${mobile ? "mobile-gallery" : ""}`} role="group" aria-label={title} onKeyDown={onKeyDown}>
        <div className="gallery-stage" {...swipeEvents}>
          <button className="gallery-image" type="button" aria-haspopup="dialog"
            aria-label={`Enlarge image. ${current.alt}`} onClick={() => show(index)}>
            <img key={current.src} src={current.src} alt={current.alt} draggable="false" />
            <span className="enlarge"><Expand aria-hidden size={19} /></span>
          </button>
          {mobile && [-1, 1].map((offset) => {
            const preview = items[(index + offset + items.length) % items.length];
            return (
              <button className="gallery-side" key={offset} type="button" onClick={() => step(offset)}
                aria-label={`Show ${preview.alt}`}>
                <img src={preview.src} alt="" draggable="false" />
              </button>
            );
          })}
        </div>
        <div className="gallery-caption">
          <p>{current.alt}</p>
          <Controls gallery={gallery} />
        </div>
      </div>
      <ImageViewer gallery={gallery} title={title} />
    </>
  );
}
