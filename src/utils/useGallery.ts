import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import type { GalleryItem } from "../types/project";

export function useGallery(items: GalleryItem[]) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const step = (amount: number) => setIndex((at) => (at + amount + items.length) % items.length);

  function show(at: number) {
    setIndex(at);
    dialog.current?.showModal();
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    step(event.key === "ArrowLeft" ? -1 : 1);
  }

  const swipeEvents = {
    onTouchStart(event: TouchEvent) {
      const touch = event.touches[0];
      start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
    },
    onTouchEnd(event: TouchEvent) {
      if (!start.current) return;
      const dx = event.changedTouches[0].clientX - start.current.x;
      const dy = event.changedTouches[0].clientY - start.current.y;
      if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) step(dx < 0 ? 1 : -1);
      start.current = null;
    },
    onTouchCancel() { start.current = null; },
  };

  return { index, count: items.length, current: items[index], step, dialog, show, onKeyDown, swipeEvents };
}
