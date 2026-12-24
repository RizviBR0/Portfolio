import { hash } from "../vendor/bencho/wake";

// Keep the artwork at 2.5x resolution with space for the stretched edge.
const width = 500, height = 541, margin = 75;
const radius = 175, maxPull = 58;

export function createPortrait(image: HTMLImageElement, canvas: HTMLCanvasElement) {
  const base = document.createElement("canvas");
  base.width = canvas.width = width + margin * 2;
  base.height = canvas.height = height + margin * 2;
  const paper = base.getContext("2d");
  const g = canvas.getContext("2d", { willReadFrequently: true });
  if (!g || !paper) return;
  const { width: w, height: h } = base;

  // Move the sticker, outline and shadow as one continuous surface.
  g.drawImage(image, margin, margin, width, height);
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

  // The image still sizes the sticker and serves as the no-canvas fallback.
  image.style.visibility = "hidden";
  const source = original.data;

  // Keep the grains anchored to the artwork. Only add colour over the warped
  // surface, never subtract opacity from the pixels they came from.
  const grains: { x: number; y: number; src: number; depth: number; sx: number; sy: number; light: number; size: number }[] = [];
  for (let j = margin; j < h - margin; j += 4) {
    for (let i = margin; i < w - margin; i += 4) {
      const id = j * w + i;
      const x = i + hash(id, 1) * 4, y = j + hash(id, 2) * 4;
      const src = (Math.floor(y) * w + Math.floor(x)) * 4;
      if (ink[src + 3] < 180) continue;
      const angle = hash(id, 3) * 2 * Math.PI;
      const depth = hash(id, 4);
      const scatter = 10 + 44 * depth;
      grains.push({
        x, y, src, depth, sx: Math.cos(angle) * scatter, sy: Math.sin(angle) * scatter,
        light: .17 + .83 * hash(id, 5) ** 5, size: 1 + hash(id, 6) * 1.45,
      });
    }
  }
  let anchorX = 0, anchorY = 0, attached = false;
  let cx = 0, cy = 0, dx = 0, dy = 0, vx = 0, vy = 0;

  return (u: number, v: number, strength: number, dt: number) => {
    const x = w / 2 + u * width, y = h / 2 + v * width;
    const inside = x >= 0 && y >= 0 && x < w && y < h
      && ink[(Math.floor(y) * w + Math.floor(x)) * 4 + 3] > 128;
    let tx = 0, ty = 0;
    if (!strength || !dt || (!inside && Math.hypot(x - anchorX, y - anchorY) > maxPull * 1.6)) {
      attached = false;
    } else if (inside || attached) {
      if (!attached) {
        anchorX = x;
        anchorY = y;
        if (!dx && !dy) { cx = x; cy = y; }
        attached = true;
      }
      // Let the contact slide on long strokes, but hold a short tug in place.
      const length = Math.hypot(x - anchorX, y - anchorY);
      const grip = Math.min(1, maxPull / Math.max(1, length));
      tx = (x - anchorX) * grip;
      ty = (y - anchorY) * grip;
      if (inside) {
        anchorX = x - tx;
        anchorY = y - ty;
      }
    }

    if (!attached && !dx && !dy && !vx && !vy) return false;
    const targetX = attached ? anchorX + tx * .8 : cx;
    const targetY = attached ? anchorY + ty * .8 : cy;
    const follow = 1 - Math.exp(-dt * 35);
    cx += (targetX - cx) * follow;
    cy += (targetY - cy) * follow;
    // Small integration steps keep the spring stable on slower displays.
    const steps = Math.max(1, Math.ceil(dt * 180));
    const step = dt / steps;
    const stiffness = attached ? 1150 : 470;
    const damping = attached ? 53 : 30;
    for (let i = 0; i < steps; i++) {
      vx += ((tx - dx) * stiffness - vx * damping) * step;
      vy += ((ty - dy) * stiffness - vy * damping) * step;
      dx += vx * step;
      dy += vy * step;
    }
    const moving = dt > 0 && Math.hypot(tx - dx, ty - dy, vx / 25, vy / 25, targetX - cx, targetY - cy) > .08;
    if (!moving) {
      dx = tx;
      dy = ty;
      vx = vy = 0;
      if (!dx && !dy) {
        g.putImageData(original, 0, 0);
        return false;
      }
    }

    // Inverse sampling fills every destination pixel, including the stretched
    // side of the pull. The smooth falloff joins the untouched photo seamlessly.
    data.set(source);
    const left = Math.max(0, Math.floor(cx - radius)), right = Math.min(w, cx + radius);
    const top = Math.max(0, Math.floor(cy - radius)), bottom = Math.min(h, cy + radius);
    for (let j = top; j < bottom; j++) {
      const row = 1 - ((j - cy) / radius) ** 2;
      for (let i = left; i < right; i++) {
        const weight = row - ((i - cx) / radius) ** 2;
        if (weight <= 0) continue;
        const sx = Math.max(0, Math.min(w - 1.001, i - dx * weight * weight));
        const sy = Math.max(0, Math.min(h - 1.001, j - dy * weight * weight));
        const ix = Math.floor(sx), iy = Math.floor(sy);
        const fx = sx - ix, fy = sy - iy;
        const a = (iy * w + ix) * 4, b = a + w * 4;
        const dest = (j * w + i) * 4;
        for (let k = 0; k < 4; k++) {
          const upper = source[a + k] * (1 - fx) + source[a + 4 + k] * fx;
          const lower = source[b + k] * (1 - fx) + source[b + 4 + k] * fx;
          data[dest + k] = upper * (1 - fy) + lower * fy;
        }
      }
    }
    const lift = Math.min(1, Math.hypot(dx, dy) / maxPull);
    for (const p of grains) {
      const weight = 1 - ((p.x - cx + dx) ** 2 + (p.y - cy + dy) ** 2) / (radius * radius);
      if (weight <= 0) continue;
      const t = lift * weight;
      const pull = weight * weight * (.8 + .65 * p.depth);
      const gx = p.x + dx * pull + p.sx * t;
      const gy = p.y + dy * pull + p.sy * t;
      const r = p.size;
      for (let j = Math.floor(gy - r); j <= gy + r; j++) {
        for (let i = Math.floor(gx - r); i <= gx + r; i++) {
          const coverage = 1 - ((i - gx) ** 2 + (j - gy) ** 2) / (r * r);
          if (coverage <= 0 || i < 0 || j < 0 || i >= w || j >= h) continue;
          const k = (j * w + i) * 4;
          const alpha = coverage * t;
          const out = alpha * 255 + (1 - alpha) * data[k + 3];
          const mix = alpha * 255 / out;
          for (let c = 0; c < 3; c++) {
            const highlight = c === 0 ? 255 : c === 1 ? 228 : 169;
            const color = ink[p.src + c] * (1 - p.light) + highlight * p.light;
            data[k + c] += (color - data[k + c]) * mix;
          }
          data[k + 3] = out;
        }
      }
    }
    g.putImageData(frame, 0, 0);
    return moving;
  };
}
