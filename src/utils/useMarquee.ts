import { useEffect, useRef, useState } from "react";

export function useMarquee() {
  const track = useRef<HTMLDivElement>(null);
  const advance = useRef<(direction: number) => void>(() => {});
  const [paused, setPaused] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const playback = useRef<(value: boolean) => void>(() => {});
  useEffect(() => playback.current(paused), [paused]);

  useEffect(() => {
    const row = track.current!;
    const viewport = row.parentElement!;
    const dialog = viewport.closest("section")?.querySelector("dialog");
    const cards = Array.from(row.querySelectorAll("button"));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const events = new AbortController();
    const options = { signal: events.signal };
    let visible = false, hover = false, focused = false;
    let step = 0, position = 0, remaining = 0, speed = 0, lastFirst = -1;
    let frame = 0, previous = 0, resumeAt = 0;
    let drag: { start: number; last: number } | null = null;
    let dragged = false;
    let stopped = reduced.matches;
    playback.current = value => { stopped = value; run(); };

    function paint() {
      // Keep one accessible copy of each design. Only move a card to the
      // other end once it has gone completely outside the clipped window.
      const count = cards.length;
      position = ((position % count) + count) % count;
      const first = Math.floor(position);
      if (first !== lastFirst) {
        cards.forEach((card, i) => {
          card.style.translate = i < first ? `${count * step}px` : "";
        });
        lastFirst = first;
      }
      row.style.transform = `translate3d(${-position * step}px,0,0)`;
    }

    function run() {
      if ((!visible && !remaining) || document.hidden || frame || !step) return;
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function tick(now: number) {
      frame = 0;
      if ((!visible && !remaining) || document.hidden) return;
      const dt = Math.max(0, Math.min(.05, (now - previous) / 1000));
      previous = now;
      const auto = !stopped && !hover && !focused && !drag && !dialog?.open;
      const target = auto && now >= resumeAt ? Math.min(34, step * .1) : 0;
      speed += (target - speed) * (1 - Math.exp(-dt * (target ? 5 : 16)));
      if (speed < .1) speed = 0;
      const delta = reduced.matches || Math.abs(remaining) < .001 ? remaining : remaining * (1 - Math.exp(-dt * 10));
      remaining -= delta;
      position += delta + speed * dt / step;
      paint();
      if (auto || speed || remaining) frame = requestAnimationFrame(tick);
    }

    advance.current = (direction) => {
      remaining += direction;
      resumeAt = performance.now() + 1500;
      run();
    };
    const resize = new ResizeObserver(() => {
      step = cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap);
      lastFirst = -1;
      paint();
      run();
    });
    resize.observe(row);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    observer.observe(viewport.closest("section") ?? viewport);
    dialog?.addEventListener("close", run, options);
    document.addEventListener("visibilitychange", run, options);
    reduced.addEventListener("change", () => setPaused(reduced.matches), options);
    viewport.addEventListener("pointerenter", e => { hover = e.pointerType === "mouse"; }, options);
    viewport.addEventListener("pointerleave", () => { hover = false; run(); }, options);
    viewport.addEventListener("focusin", e => {
      if (!(e.target instanceof HTMLButtonElement) || !e.target.matches(":focus-visible")) return;
      focused = true;
      speed = remaining = 0;
      const bounds = e.target.getBoundingClientRect();
      const area = viewport.getBoundingClientRect();
      if (bounds.left < area.left || bounds.right > area.right) {
        position = cards.indexOf(e.target);
        paint();
      }
    }, options);
    viewport.addEventListener("focusout", () => { focused = false; run(); }, options);
    viewport.addEventListener("pointerdown", e => {
      if (!e.isPrimary || e.button !== 0) return;
      dragged = false;
      drag = { start: e.clientX, last: e.clientX };
      speed = remaining = 0;
    }, options);
    viewport.addEventListener("pointermove", e => {
      if (!drag || !e.isPrimary || !step) return;
      if (!dragged && Math.abs(e.clientX - drag.start) < 6) return;
      if (!dragged) viewport.setPointerCapture(e.pointerId);
      dragged = true;
      position += (drag.last - e.clientX) / step;
      drag.last = e.clientX;
      paint();
    }, options);
    function release() {
      if (!drag) return;
      drag = null;
      resumeAt = performance.now() + 1200;
      run();
    }
    window.addEventListener("pointerup", release, options);
    window.addEventListener("pointercancel", release, options);
    viewport.addEventListener("click", e => {
      if (dragged && e.detail) e.stopPropagation();
    }, { ...options, capture: true });
    viewport.addEventListener("wheel", e => {
      if (!step || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      position += e.deltaX / step;
      paint();
    }, { ...options, passive: false });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      events.abort();
    };
  }, []);

  return { track, advance, paused, toggle: () => setPaused(value => !value) };
}
