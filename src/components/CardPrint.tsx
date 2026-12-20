import { useEffect, useRef, type RefObject } from "react";
import { mix } from "framer-motion";

// Paper, highlight, outer, middle and center inks. Neighboring palettes
// share a hue so the print stays saturated throughout the blend.
const profilePalettes = [
  { name: "Mango", colors: ["#ffcf48", "#ffed99", "#ff961a", "#ff6b1f", "#fa3921"] },
  { name: "Rose", colors: ["#ffb7d5", "#ffecde", "#ff87ae", "#fa507c", "#d91557"] },
  { name: "Bluebell", colors: ["#aebffb", "#e4f0ff", "#8389ff", "#6462f5", "#3735cc"] },
  { name: "Mint", colors: ["#9ee3c2", "#edffbc", "#5bcda0", "#14b788", "#038265"] },
];
// Deeper inks keep the white contact links readable as the contours pass.
const footerPalettes = [
  { name: "Cobalt", colors: ["#374575", "#566692", "#2a3764", "#21294d", "#141a34"] },
  { name: "Plum", colors: ["#624059", "#825d79", "#51334d", "#39243c", "#28192e"] },
  { name: "Indigo", colors: ["#493e73", "#6a6092", "#3b3161", "#2a244a", "#1b1834"] },
  { name: "Lagoon", colors: ["#28565c", "#477878", "#214650", "#193540", "#10242e"] },
];

// Draw in the same coordinates on every card. The frame ends just above the name.
const W = 416, H = 332;
const circle = Array.from({ length: 160 }, (_, i) => {
  const a = i * Math.PI / 80;
  return { a, x: Math.cos(a), y: Math.sin(a) };
});

function makePrint(g: CanvasRenderingContext2D, colors: string[], footer: boolean) {
  const [paper, light, outer, mid, inner] = colors;
  function blend(from: string, to: string, x: number, y: number) {
    const gradient = g.createLinearGradient(195, 142, x, y);
    gradient.addColorStop(0, from);
    gradient.addColorStop(1, to);
    return gradient;
  }

  // Broad swaths of ink interleaved with hairlines, like a screen print.
  const bands = [
    [342, outer, 1.2], [326, light, 2],
    [304, blend(outer, light, 300, 303), 0], [287, paper, 1.1],
    [264, blend(paper, outer, 230, 174), 0],
    [254, light, 1.25], [246, light, 1.25], [218, light, 3.5],
    [209, blend(outer, mid, 220, 198), 0],
    [177, blend(inner, mid, 271, 315), 0], [146, mid, 1],
    [118, blend(mid, inner, 105, 20), 0],
  ] as const;

  return (time: number, xOffset: number, yOffset: number, ripple: { x: number; y: number; age: number }) => {
    const { sin, cos } = Math;
    const cx = 220 + 24 * sin(.47 * time) + xOffset;
    const cy = 148 + 16 * cos(.56 * time) + yOffset;
    const wave = 1 - ripple.age;
    const front = 420 * (1 - wave * wave);
    g.clearRect(0, 0, W, H);
    for (const [radius, color, line] of bands) {
      // Give each contour a slightly different phase so the gaps breathe.
      const drift = .34 * time + .6 * radius / 190;
      const phase = .65 * time + 1.8 * radius / 190;
      g.beginPath();
      for (const point of circle) {
        const a = point.a;
        const r = radius * .86 * (1 + .13 * sin(3 * a + drift) + .08 * cos(5 * a - phase)
          + .12 * cos(2 * a + drift) + .034 * sin(7 * a + drift));
        let x = cx + point.x * r * (footer ? .88 : 1.18);
        let y = cy + point.y * r * (footer ? 1.05 : .8) - radius * .019 + .31 * (x - cx);

        if (wave > 0) {
          const dx = x - ripple.x, dy = y - ripple.y;
          const d = Math.sqrt(dx * dx + dy * dy) || 1;
          const band = (d - front) / 46;
          if (Math.abs(band) < 3) {
            const push = 34 * wave * Math.exp(-band * band) * Math.sin(2.3 * band) / d;
            x += dx * push;
            y += dy * push;
          }
        }
        // Bend the lower contours into the paper before they reach the text.
        if (!footer && y > 160) {
          const depth = (y - 160) / 160;
          y = 160 + 160 * Math.tanh(depth) + 11 * sin(.018 * x + .49 * time) * (1 - Math.exp(-2.56 * depth));
        }
        g.lineTo(x, y);
      }
      g.closePath();
      if (line) {
        g.strokeStyle = color;
        g.lineWidth = footer ? line * .55 : line;
        g.stroke();
      } else {
        g.fillStyle = color;
        g.fill();
      }
    }
  };
}

export function CardPrint({ shuffleRef, footer = false }: {
  shuffleRef?: RefObject<(() => string) | null>;
  footer?: boolean;
}) {
  const surface = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = surface.current!;
    const g = canvas.getContext("2d");
    const card = canvas.closest(footer ? ".outro" : ".profile-card");
    if (!g || !(card instanceof HTMLElement)) return;
    g.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    const palettes = footer ? footerPalettes : profilePalettes;
    const cycleSeconds = footer ? 8 : 6;
    let colors = palettes[0].colors;
    let paint = makePrint(g, colors, footer);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = false, frame = 0, last = 0, elapsed = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    const ripple = { x: 0, y: 0, age: 1 };

    let target = 1, progress = 0, duration = cycleSeconds;
    let mixers = colors.map((color, i) => mix(color, palettes[target].colors[i]));

    function transitionTo(index: number, seconds: number) {
      target = index % palettes.length;
      progress = 0;
      duration = seconds;
      mixers = colors.map((color, i) => mix(color, palettes[target].colors[i]));
    }

    const blendColors = (dt: number) => {
      progress = Math.min(1, progress + dt / duration);
      const weight = .5 - .5 * Math.cos(Math.PI * progress);
      colors = mixers.map((sample) => sample(weight));
      card.style.backgroundColor = colors[0];
      paint = makePrint(g, colors, footer);
      if (progress === 1) {
        card.querySelectorAll("[data-glass-host]").forEach((host) => {
          host.dispatchEvent(new Event("glass-measure"));
        });
        transitionTo(target + 1, cycleSeconds);
      }
    };

    // Retarget from the visible colors, even on consecutive clicks.
    if (shuffleRef) shuffleRef.current = () => {
      transitionTo(target + Number(progress > .5 || duration < cycleSeconds), .72);
      const name = palettes[target].name;
      if (reduce.matches) {
        blendColors(duration);
        paint(elapsed, x, y, ripple);
      }
      return name;
    };

    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      const moving = ripple.age < 1 || Math.abs(targetX - x) + Math.abs(targetY - y) > .1;
      // Full refresh during a gesture. Slow ink drift only needs 30 fps.
      if (now <= last || (!moving && now - last < 32)) return;
      const dt = Math.min(.064, (now - last) / 1000);
      last = now;
      elapsed += dt;
      blendColors(dt);
      const follow = 1 - Math.exp(-dt * 7);
      x += (targetX - x) * follow;
      y += (targetY - y) * follow;
      ripple.age = Math.min(1, ripple.age + dt / 1.25);
      paint(elapsed, x, y, ripple);
    }

    function move(event: PointerEvent) {
      if (reduce.matches || !event.isPrimary) return;
      const rect = canvas.getBoundingClientRect();
      const u = (event.clientX - rect.left) / rect.width;
      const v = (event.clientY - rect.top) / rect.height;
      targetX = (u - .5) * 84;
      targetY = (Math.min(v, 1) - .5) * 58;
      if (event.type === "pointerdown" && event.button === 0 && v < 1
        && event.target instanceof Element && !event.target.closest("button, a")) {
        ripple.x = u * W;
        ripple.y = v * H;
        ripple.age = 0;
      }
    }

    function leave(event?: PointerEvent) {
      if (event?.type === "pointerup" && event.pointerType === "mouse") return;
      targetX = targetY = 0;
    }

    function sync() {
      cancelAnimationFrame(frame);
      if (active && !document.hidden && !reduce.matches) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      } else {
        x = y = targetX = targetY = 0;
        ripple.age = 1;
        paint(elapsed, x, y, ripple);
      }
    }

    paint(elapsed, x, y, ripple);
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    const events = new AbortController();
    const options = { signal: events.signal, passive: true };
    reduce.addEventListener("change", sync, options);
    document.addEventListener("visibilitychange", sync, options);
    card.addEventListener("pointermove", move, options);
    card.addEventListener("pointerdown", move, options);
    card.addEventListener("pointerup", leave, options);
    card.addEventListener("pointerleave", leave, options);
    card.addEventListener("pointercancel", leave, options);
    return () => {
      if (shuffleRef) shuffleRef.current = null;
      events.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [shuffleRef, footer]);

  return <canvas ref={surface} className={footer ? "footer-print" : "card-print"}
    width={W * (footer ? 4 : 2)} height={H * 2} aria-hidden="true" />;
}
