import { hash } from "../vendor/bencho/wake";

// Work at 2.5× the nominal 200px sticker size. The transparent margin leaves
// room for flecks to fly beyond the silhouette without clipping at the edges.
const width = 500, height = 541, margin = 75;
const brush = width * .16;
const step = 3.8; // Roughly 1.5 CSS pixels between grains on the largest card.
const rim = 12; // Sample the sticker outline without turning the shadow into grains.
const depthScale = .28;

// Keep a fixed scatter of samples so each grain can return to its own pixel.
function samplePortrait(pixels: Uint8ClampedArray, w: number, h: number) {
  function grain(i: number, j: number) {
    const id = j * w + i;
    const x = margin - rim + (i + hash(id, 1)) * step;
    const y = margin - rim + (j + hash(id, 2)) * step;
    const src = (Math.floor(y) * w + Math.floor(x)) * 4;
    if (!pixels[src + 3]) return;

    // Give neighboring grains a shared breeze with individual curved paths.
    // Nothing depends on elapsed time once the hand comes to rest.
    const current = Math.sin(x * .082 + y * .11) + Math.cos(y * .19 - x * .03);
    const angle = Math.atan2(y - h * .85, (x - w / 2) * 3) + (hash(id, 3) - .5) * .82 + .21 * current;
    const depth = hash(id, 7);
    const room = Math.min(x, w - x, y, h - y) - 34;
    const flight = Math.min(10 + 88 * hash(id, 4) ** 1.2, room * (1 - depth * depthScale));
    return {
      x, y, src, lift: 0, velocity: 0,
      // Warp the brush in portrait space. Nearby grains lift in wisps,
      // and retracing a stroke finds exactly the same contours.
      warpX: 21 * Math.sin(.086 * y + .037 * x) + 7 * Math.cos(.17 * x - .12 * y),
      warpY: 18 * Math.cos(.092 * x - .043 * y) + 6 * Math.sin(.15 * y + .117 * x),
      dx: Math.cos(angle) * flight, dy: Math.sin(angle) * flight - 5,
      bend: (hash(id, 5) - .5) * 1.45, speed: 18 + 8 * hash(id, 6),
      bias: Math.min(1, (.22 + .78 * hash(id, 9)) * (.88 + .18 * current)),
      depth, radius: 1.33 + 1.96 * hash(id, 8),
    };
  }
  const grains: NonNullable<ReturnType<typeof grain>>[] = [];
  for (let j = 0; j * step < height + 2 * rim; j++) {
    for (let i = 0; i * step < width + 2 * rim; i++) {
      const p = grain(i, j);
      if (p) grains.push(p);
    }
  }
  grains.sort((a, b) => a.depth - b.depth);
  return grains;
}

export function createPortrait(image: HTMLImageElement, canvas: HTMLCanvasElement) {
  const base = document.createElement("canvas");
  base.width = canvas.width = width + margin * 2;
  base.height = canvas.height = height + margin * 2;
  const paper = base.getContext("2d");
  const g = canvas.getContext("2d", { willReadFrequently: true });
  if (!g || !paper) return;
  const { width: w, height: h } = base;

  // Cache the outline and shadow before cutting the ink. Otherwise the
  // sticker's white border would also appear inside every tiny opening.
  g.drawImage(image, margin, margin, width, height);
  const pixels = g.getImageData(0, 0, w, h).data;
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8;
    paper.drawImage(canvas, 9 * Math.cos(a), 9 * Math.sin(a));
  }
  paper.globalCompositeOperation = "source-in";
  paper.fillStyle = "#fffaf1";
  paper.fillRect(0, 0, w, h);
  paper.globalCompositeOperation = "source-over";
  paper.drawImage(canvas, 0, 0);
  const ink = paper.getImageData(0, 0, w, h).data;
  g.clearRect(0, 0, w, h);
  g.save();
  g.shadowColor = "#3d200d38";
  g.shadowOffsetY = 16;
  g.shadowBlur = 12;
  g.drawImage(base, 0, 0);
  g.restore();
  const original = g.getImageData(0, 0, w, h);
  const frame = g.createImageData(w, h);
  const data = frame.data;
  const grains = samplePortrait(ink, w, h);

  // Blend grains at subpixel positions in a single buffer. Passing no source
  // lifts ink from the photo, passing a sample places that ink in the air.
  function dab(x: number, y: number, r: number, opacity: number, src?: number) {
    const falloff = 1.25 / (r * r);
    for (let j = Math.floor(y - r); j < y + r; j++) {
      const row = 1.25 - (j + .5 - y) ** 2 * falloff;
      if (row <= 0) continue;
      for (let i = Math.floor(x - r); i < x + r; i++) {
        const cover = row - (i + .5 - x) ** 2 * falloff;
        if (cover <= 0) continue;
        const k = (j * w + i) * 4;
        const a = Math.min(1, cover) * opacity;
        if (src === undefined) {
          data[k + 3] *= 1 - a;
          continue;
        }
        // Source-over with unpremultiplied ImageData colors.
        const out = a * 255 + (1 - a) * data[k + 3];
        const mix = a * 255 / out;
        data[k] += (ink[src] - data[k]) * mix;
        data[k + 1] += (ink[src + 1] - data[k + 1]) * mix;
        data[k + 2] += (ink[src + 2] - data[k + 2]) * mix;
        data[k + 3] = out;
      }
    }
  }

  const active: typeof grains = [];
  let lastX = NaN, lastY = NaN;
  let flowX = 0, flowY = 0, settled = false;
  image.style.visibility = "hidden";

  return (u: number, v: number, strength: number, dt: number) => {
    const px = w / 2 + u * width, py = h / 2 + v * width;
    // Hit-test the unbroken image, even with the pointer inside a gap.
    if (!dt || px < 0 || py < 0 || px >= w || py >= h
      || !pixels[(Math.floor(py) * w + Math.floor(px)) * 4 + 3]) strength = 0;
    if (strength && settled && px === lastX && py === lastY) return false;
    if (!strength && !active.length) {
      lastX = lastY = NaN;
      flowX = flowY = 0;
      return false;
    }

    // Smooth pointer velocity over a few frames. Cap fast swipes and ignore
    // jumps so crossing the card can't push grains across the whole portrait.
    const tracking = strength && Number.isFinite(lastX);
    const vx = tracking ? px - lastX : 0, vy = tracking ? py - lastY : 0;
    const distance = Math.hypot(vx, vy);
    const gain = distance < brush && dt ? 20 / Math.hypot(distance, 350 * dt) : 0;
    const follow = 1 - Math.exp(-dt * 17);
    flowX += (vx * gain - flowX) * follow;
    flowY += (vy * gain - flowY) * follow;
    if (!dt || Math.hypot(flowX, flowY) < .04) flowX = flowY = 0;
    lastX = strength ? px : NaN;
    lastY = strength ? py : NaN;

    let moving = !!(flowX || flowY);
    active.length = 0;
    for (const p of grains) {
      const dx = p.x - px, dy = p.y - py;
      const d2 = dx * dx + dy * dy;
      if (!p.lift && !p.velocity && (!strength || d2 * .62 >= brush * brush)) continue;
      const warp = Math.min(1, d2 / (brush * brush * .24));
      const x = dx + dy * .42 + p.warpX * warp;
      const y = dy * 1.16 + p.warpY * warp;
      const reach = Math.max(x * x + y * y, d2 * .62);
      const target = p.bias * strength * Math.max(0, 1 - reach / (brush * brush)) ** 2;
      if (!target && !p.lift && !p.velocity) continue;

      // A critically damped lift has no bounce or repeating idle motion.
      // Reversals carry the current velocity instead of restarting a tween.
      const { speed } = p;
      const delta = p.lift - target;
      const impulse = (p.velocity + speed * delta) * dt;
      const decay = Math.exp(-speed * dt);
      p.lift = target + (delta + impulse) * decay;
      p.velocity = (p.velocity - speed * impulse) * decay;
      if (!dt || (Math.abs(p.lift - target) < .001 && Math.abs(p.velocity) < .05)) {
        p.lift = target;
        p.velocity = 0;
      } else moving = true;
      if (p.lift > .001) active.push(p);
    }

    settled = !moving;
    if (!active.length) {
      g.putImageData(original, 0, 0);
      return moving;
    }
    data.set(original.data);
    for (const p of active) {
      dab(p.x, p.y, step * .79, Math.min(1, p.lift * 1.64));
    }

    for (const p of active) {
      const t = p.lift;
      // Project the curved path in depth. The grain retraces it on release.
      const perspective = 1 / (1 - t * p.depth * depthScale);
      const bend = p.bend * (1 - t);
      const drift = (.55 + .45 * p.depth) * t * (2 - t);
      const x = p.x + (p.dx - p.dy * bend) * t * perspective + flowX * drift;
      const y = p.y + (p.dy + p.dx * bend) * t * perspective + flowY * drift;
      const alpha = Math.min(1, t * 5.4) * (.86 + .14 * p.depth);
      dab(x, y, p.radius * perspective, alpha * ink[p.src + 3] / 255, p.src);
    }
    g.putImageData(frame, 0, 0);
    return moving;
  };
}
