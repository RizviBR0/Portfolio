import { useEffect, useRef } from "react";
import { W, H, cube, RAMPS, hash, clamp } from "./wake";

/* ══ ASCII wake ═══════════════════════════════════════════
   A cube drawn in ink dots, the dots shrinking toward
   its edge like a halftone. The pointer drags a wake through it:
   right under the hand the characters thicken to their densest
   and stay that way while the hand rests, and
   along the path it came from they thin back out, @ to # to + to
   a dot, as the wake cools. The glyphs lean toward the hand while
   it is near. Press and a ring goes out from the press.

   ── A GRID OF NUMBERS, THEN A RAMP ──────────────────────
   Every cell holds one number. The hand adds to it along the
   line it moved,
   so a fast stroke leaves no gaps; every frame the whole grid
   cools by the same fraction. The number picks a character off
   a ramp of glyphs, lightest to densest. That is the whole
   effect — the same field-then-palette idea as the Heat map,
   with characters where the heat map has colours.

   ── THE SHIMMER ─────────────────────────────────────────
   A cell that is in the wake picks its glyph with a little
   noise, re-dealt every few frames, so the warm part of the wake
   flickers between neighbouring characters the way a terminal
   redraw does. The cold field never flickers. */

/* the face is the system's own monospace — nothing downloaded */
const MONO = 'ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace';

/* below this much heat a cell is the field: a dot */
const COLD = 0.04;
/* how long a press's ring takes to spread and fade, s */
const RING_S = 2.2;

export type WakeFrame = {
  x: number;
  y: number;
  spread: number;
  hovering: boolean;
  dt: number;
};

type WakeProps = {
  glyphs?: string;
  size?: number;
  reach?: number;
  trail?: number;
  pull?: number;
  shape?: typeof cube;
  scatter?: boolean;
  onFrame?: (frame: WakeFrame) => boolean | undefined;
};

export function ASCIIWake({
  /* the ramp of glyphs */
  glyphs = "Classic",
  /* how big a character is, px */
  size = 10,
  /* how wide the wake is, 0..100 */
  reach = 50,
  /* seconds for the wake to cool */
  trail = 1.2,
  /* how far the glyphs lean toward the hand, 0..100 */
  pull = 40,
  shape = cube,
  scatter = false,
  onFrame,
}: WakeProps = {}) {
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const context = cv.current?.getContext("2d");
    if (!context) return;
    const g = context;
    const c = g.canvas;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const s = {
      cols: 0, rows: 0, cw: 0, ch: 0, ox: 0, oy: 0, font: "", ink: "",
      /* the wake, one number per cell */
      heat: new Float32Array(0),
      /* how far inside the shape each cell is, 0 outside to 1 */
      mask: new Float32Array(0),
      /* the hand: where it is, where it was last stamped, and how
         present it is (for the lean, which follows it out) */
      hx: -999, hy: -999, lx: NaN, ly: NaN, near: 0, inside: false, touch: false,
      /* rings going out from presses */
      rings: [] as { x: number; y: number; t: number }[],
      deal: 0, tick: 0,
      raf: 0, ratio: 1,
      // Only the portrait scatters. Each dot keeps its initial direction on the way back.
      dx: new Float32Array(0), dy: new Float32Array(0),
      x: 0, y: 0,
    };

    /* the grid for a character size, cut to the shape */
    function build() {
      const r = Math.min(2, Math.max(scatter ? 1.5 : 1, window.devicePixelRatio || 1));
      s.ratio = r;
      c.width = Math.round(W * r);
      c.height = Math.round(H * r);
      /* which way round the shading reads: is the ink light (a dark page)? */
      s.ink = getComputedStyle(c).color;
      const ink = s.ink.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0];
      const dark = (ink[0] * 0.299 + ink[1] * 0.587 + ink[2] * 0.114) > 128;
      /* rows a little tighter than the face's own leading, so the
         resting dots sit on an even grid rather than in stripes */
      s.ch = size * (scatter ? .62 : .82);
      s.cw = size * 0.62;
      s.cols = Math.floor(W / s.cw - 0.5);
      s.rows = Math.floor(H / s.ch);
      s.font = `500 ${size}px ${MONO}`;
      const cells = s.cols * s.rows;
      s.heat = new Float32Array(cells);
      s.mask = new Float32Array(cells);
      if (scatter) {
        s.dx = new Float32Array(cells);
        s.dy = new Float32Array(cells);
      }
      /* the grid centred in the block, whatever is left over split */
      const ox = (s.ox = (W - s.cols * s.cw) / 2), oy = (s.oy = (H - s.rows * s.ch) / 2);
      for (let j = 0; j < s.rows; j++) {
        for (let i = 0; i < s.cols; i++) {
          const x = ox + (i + 0.5 + (j & 1) * 0.5) * s.cw - W / 2, y = oy + (j + 0.5) * s.ch - H / 2;
          const k = j * s.cols + i;
          s.mask[k] = shape(x, y, dark);
          if (scatter && s.mask[k]) {
            const a = Math.atan2(y, x) + (hash(k, 2) - .5) * 1.5;
            const distance = 3 + 14 * hash(k, 3) ** 2;
            s.dx[k] = Math.cos(a) * distance;
            s.dy[k] = Math.sin(a) * distance * .62;
          }
        }
      }
    }

    /* heat dropped on the grid in a soft round at a point */
    function stamp(x: number, y: number, rad: number, amt: number) {
      x -= s.ox; y -= s.oy;
      const c0 = Math.max(0, Math.floor((x - rad) / s.cw));
      const c1 = Math.min(s.cols - 1, Math.ceil((x + rad) / s.cw));
      const r0 = Math.max(0, Math.floor((y - rad) / s.ch));
      const r1 = Math.min(s.rows - 1, Math.ceil((y + rad) / s.ch));
      const R2 = rad * rad;
      for (let j = r0; j <= r1; j++) {
        const dy = (j + 0.5) * s.ch - y;
        for (let i = c0; i <= c1; i++) {
          const dx = (i + 0.5 + (j & 1) * 0.5) * s.cw - x;
          const q = (dx * dx + dy * dy) / R2;
          if (q >= 1) continue;
          const t = 1 - q;
          const k = j * s.cols + i;
          s.heat[k] = Math.min(1, s.heat[k] + amt * t * t);
        }
      }
    }

    /* the wake's width: one cell's worth at 0, a broad swathe at 100 */
    const rad = 12 + (clamp(reach, 0, 100) / 100) * 58;
    const ramp = RAMPS[glyphs] ?? RAMPS.Classic;

    function paint() {
      g.setTransform(s.ratio, 0, 0, s.ratio, 0, 0);
      g.clearRect(0, 0, W, H);
      /* one ink for everything, the theme's own */
      g.fillStyle = s.ink;
      /* the resting dot: a real circle rather than a full stop, so
         it can be bigger than the face draws one */
      /* a halftone: the dot's AREA follows the density, up to nearly
         touching its neighbours where the shape is fullest */
      const dot = Math.min(s.cw, s.ch) * (scatter ? .36 : .44);
      g.font = s.font;
      g.textAlign = "center";
      g.textBaseline = "middle";
      const top = ramp.length - 1;
      /* the lean: up to most of a cell toward the hand, fading with
         distance over twice the wake's width */
      const lean = (clamp(pull, 0, 100) / 100) * s.near;
      const far = rad * 2;
      const far2 = far * far;
      /* the hand's own heat, worked out fresh each frame rather than
         stored, so it never cools: a hand at rest keeps its patch */
      const R2 = rad * rad;
      /* the rings, as a band that passes rather than heat that stays:
         a press leaves nothing behind it, only the wave going out */
      const rings = s.rings.map((r) => {
        /* slow and smooth: it eases out as it spreads, a soft wide band
           that fades over its whole life rather than snapping off */
        const p = r.t / RING_S;
        const e = 1 - Math.pow(1 - p, 3);
        return { x: r.x, y: r.y, R: 8 + e * 260, amp: 0.6 * (1 - p) * (1 - p) * Math.min(1, p * 6) };
      });
      g.beginPath();
      for (let j = 0; j < s.rows; j++) {
        const y = s.oy + (j + 0.5) * s.ch;
        for (let i = 0; i < s.cols; i++) {
          const k = j * s.cols + i;
          const m = s.mask[k];
          if (m <= 0) continue;
          /* odd rows sit half a cell over: a halftone screen */
          const cx = s.ox + (i + 0.5 + (j & 1) * 0.5) * s.cw;
          let h = s.heat[k];
          if (s.near > 0.002) {
            const q = ((cx - s.hx) ** 2 + (y - s.hy) ** 2) / R2;
            if (q < 1) h = Math.max(h, 0.95 * s.near * (1 - q) * (1 - q));
          }
          for (const r of rings) {
            /* a wide band, so the ring is a soft swell rather than a line */
            const d = (Math.hypot(cx - r.x, y - r.y) - r.R) / 24;
            if (d > -2.5 && d < 2.5) h += r.amp * Math.exp(-d * d);
          }
          /* the faint faces take a little less of the wake, but only a
             little: scaled by the density outright, the lightest face
             never got warm enough to show a glyph at all */
          h *= 0.55 + 0.45 * m;
          const v = Math.min(1, h);
          /* the warm part shimmers, the cold field holds still */
          let u = v * top + 0.5;
          if (h > COLD) u += (hash(k, s.deal) - 0.5) * 1.6 * Math.min(1, h * 2);
          const idx = clamp(Math.floor(u), 1, top);
          let x = cx;
          let yy = y;
          if (scatter) {
            const distance = v;
            x += s.dx[k] * distance;
            yy += s.dy[k] * distance;
          }
          if (lean > 0.002) {
            const dx = s.hx - x, dy = s.hy - yy;
            const d2 = dx * dx + dy * dy;
            if (d2 < far2) {
              const f = 1 - d2 / far2;
              const d = Math.sqrt(d2) || 1;
              /* toward the hand by a share of the gap, never past it */
              const amount = Math.min(d * 0.6, 14 * lean * f * f);
              // The portrait pushes dots away from the pointer instead.
              const offset = (scatter ? -amount * 2 : amount) / d;
              x += dx * offset;
              yy += dy * offset;
            }
          }
          /* cold, or the lightest step: the dot, smaller toward the
             shape's edge, so the wake fades back into the field
             without a glyph popping in or out */
          if (h <= COLD || idx === 1) {
            const radius = Math.max(0.45, dot * Math.sqrt(m));
            g.moveTo(x + radius, yy);
            g.arc(x, yy, radius, 0, Math.PI * 2);
            continue;
          }
          g.fillText(ramp[idx], x, yy);
        }
      }
      g.fill();
      g.globalAlpha = 1;
    }

    function updatePortrait(dt: number) {
      // A tap can end between two frames. Give the portrait a short impulse
      // at the contact point, while the ring travels only through the print.
      const pressed = s.rings.some((r) => r.t < .12);
      return onFrame?.({ x: s.x, y: s.y, spread: pressed ? 1.16 : Number(s.inside),
        hovering: s.inside && !s.touch, dt });
    }

    /* the loop runs only while the wake is warm or the hand is moving */
    function run() {
      if (s.raf || reduce.matches) return;
      let prev = performance.now();
      let settled = false;
      const step = (time: number) => {
        const dt = clamp((time - prev) / 1000, 0, .05);
        prev = time;
        if (!dt) {
          s.raf = requestAnimationFrame(step);
          return;
        }
        /* the cooling: the same fraction off every cell, so a trail
           of seconds T is down to a twentieth after T */
        const keep = Math.exp((-dt * 3) / Math.max(0.1, trail));
        let warm = 0;
        for (let k = 0; k < s.heat.length; k++) {
          const h = s.heat[k] * keep;
          s.heat[k] = h < 0.003 ? 0 : h;
          if (s.heat[k] > warm) warm = s.heat[k];
        }
        /* the rings run outward for RING_S and are gone */
        s.rings = s.rings.filter((r) => (r.t += dt) < RING_S);
        /* the lean follows the hand in and out */
        const target = s.inside ? 1 : 0;
        s.near += (target - s.near) * (1 - Math.pow(0.004, dt));
        // Collapse at the last pointer position, without sweeping back across the face.
        const x = s.inside ? (s.hx - W / 2) / (W / 2) : s.x;
        const y = s.inside ? (s.hy - H / 2) / (H / 2) : s.y;
        const follow = 1 - Math.exp(-dt * 60);
        s.x += (x - s.x) * follow;
        s.y += (y - s.y) * follow;
        s.tick += dt;
        if (s.tick > 0.07) { s.tick = 0; s.deal++; }
        const still = warm === 0 && !s.rings.length && Math.max(
          Math.abs(s.near - target), Math.abs(s.x - x), Math.abs(s.y - y),
        ) < 0.004;
        if (still) { s.near = target; s.x = x; s.y = y; }
        // Let lifted particles drift without redrawing a settled halftone.
        if (!still || !settled) paint();
        settled = still;
        const floating = updatePortrait(dt);
        s.raf = still && !floating ? 0 : requestAnimationFrame(step);
      };
      s.raf = requestAnimationFrame(step);
    }

    /* the pointer in the block's own units — the wall zooms cards */
    function where(e: PointerEvent) {
      const r = c.getBoundingClientRect();
      return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
    }

    /* the hand stamps along the whole line since its last frame, a
       stamp every third of a radius, so a flick is one stroke */
    function move(e: PointerEvent) {
      if (reduce.matches || !e.isPrimary || (e.pointerType === "touch" && !e.buttons)) return;
      const { x, y } = where(e);
      if (Number.isNaN(s.lx)) {
        s.lx = x; s.ly = y;
        s.x = x * 2 / W - 1;
        s.y = y * 2 / H - 1;
      }
      const d = Math.hypot(x - s.lx, y - s.ly);
      const n = Math.max(1, Math.ceil(d / (rad / 3)));
      for (let k = 1; k <= n; k++) {
        const f = k / n;
        stamp(s.lx + (x - s.lx) * f, s.ly + (y - s.ly) * f, rad, 0.5);
      }
      s.lx = x; s.ly = y; s.hx = x; s.hy = y;
      s.inside = true;
      s.touch = e.pointerType === "touch";
      run();
    }

    function leave(e: PointerEvent) {
      if (e.type === "pointerup" && e.pointerType === "mouse") return;
      s.inside = false;
      s.lx = NaN;
      run();
    }

    function press(e: PointerEvent) {
      if (reduce.matches || !e.isPrimary || e.button !== 0) return;
      move(e);
      s.rings.push({ ...where(e), t: 0 });
      if (s.rings.length > 4) s.rings.shift();
    }

    function reset() {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
      s.rings = [];
      s.inside = false;
      s.lx = NaN;
      s.x = s.y = s.near = 0;
      build();
      paint();
      updatePortrait(0);
    }

    reset();
    /* a theme flip turns the shading round, so the field is rebuilt */
    const mo = new MutationObserver(reset);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const events = new AbortController();
    const options = { signal: events.signal, passive: true };
    reduce.addEventListener("change", reset, options);
    document.addEventListener("visibilitychange", reset, options);
    c.addEventListener("pointerenter", move, options);
    c.addEventListener("pointermove", move, options);
    c.addEventListener("pointerdown", press, options);
    c.addEventListener("pointerup", leave, options);
    c.addEventListener("pointerleave", leave, options);
    c.addEventListener("pointercancel", leave, options);
    return () => {
      events.abort();
      mo.disconnect();
      cancelAnimationFrame(s.raf);
    };
  }, [glyphs, size, reach, trail, pull, shape, scatter, onFrame]);

  return (
    <div className="asc" role={scatter ? undefined : "img"}
      aria-hidden={scatter || undefined}
      aria-label={scatter ? undefined : "A cube of dots that a pointer drags a wake through"}>
      <canvas ref={cv} className="asc-canvas" aria-hidden="true" />
    </div>
  );
}
