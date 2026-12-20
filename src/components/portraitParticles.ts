import { hash } from "../vendor/bencho/wake";

// Work at 2.5× the nominal 200px sticker size. The transparent margin leaves
// room for flecks to fly beyond the silhouette without clipping at the edges.
const width = 500, height = 541, margin = 75;
const cell = 11;
const brush = width * .14;

type Fleck = {
  x: number; y: number;
  dx: number; dy: number;
  vx: number; vy: number;
  cos: number; sin: number;
  radius: number; speed: number;
  ink: string; lift: number;
};

export function createPortrait(image: HTMLImageElement, canvas: HTMLCanvasElement) {
  const base = document.createElement("canvas");
  base.width = canvas.width = width + margin * 2;
  base.height = canvas.height = height + margin * 2;
  const paper = base.getContext("2d");
  const g = canvas.getContext("2d");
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
  g.clearRect(0, 0, w, h);
  g.save();
  g.shadowColor = "#3d200d38";
  g.shadowOffsetY = 16;
  g.shadowBlur = 12;
  g.drawImage(base, 0, 0);
  g.restore();
  paper.clearRect(0, 0, w, h);
  paper.drawImage(canvas, 0, 0);

  // Stagger the samples like the halftone behind the portrait. Small variations
  // in spacing, speed and curvature break up the edge of the brush.
  const flecks: Fleck[] = [];
  for (let row = 0; row * cell < height; row++) {
    for (let col = 0; col * cell < width; col++) {
      const id = row * width + col;
      const x = margin + (col + (row % 2) / 2) * cell + hash(id, 1);
      const y = margin + row * cell + hash(id, 2);
      const k = (Math.floor(y) * w + Math.floor(x)) * 4;
      if (pixels[k + 3] < 128) continue;
      const twist = (hash(id, 3) - .5) * 2.7;
      const distance = 17 + 68 * hash(id, 4) ** 1.3;
      flecks.push({
        x, y, dx: 0, dy: 0, vx: 0, vy: 0, lift: 0,
        cos: Math.cos(twist) * distance, sin: Math.sin(twist) * distance,
        radius: 2.65 + hash(id, 5) * 3.1,
        speed: 18 + hash(id, 6) * 10,
        ink: `rgb(${pixels[k]} ${pixels[k + 1]} ${pixels[k + 2]})`,
      });
    }
  }
  image.style.visibility = "hidden";
  const moving: Fleck[] = [];
  let elapsed = 0;

  return (u: number, v: number, strength: number, dt: number) => {
    const px = w / 2 + u * width, py = h / 2 + v * width;
    // Use the original alpha, even if the cursor is now sitting in a gap.
    if (px < 0 || py < 0 || px >= w || py >= h
      || !pixels[(Math.floor(py) * w + Math.floor(px)) * 4 + 3]) strength = 0;
    if (!strength && !moving.length) return false;
    elapsed += dt;
    moving.length = 0;
    for (const p of flecks) {
      const x = p.x - px, y = p.y - py;
      const d2 = x * x + y * y;
      const hit = strength > 0 && d2 < brush * brush;
      if (!hit && !p.dx && !p.dy) continue;

      const falloff = hit ? strength * (1 - d2 / (brush * brush)) ** 2 : 0;
      const amount = falloff / Math.sqrt(d2 + 16);
      const pushX = (p.cos * x - p.sin * y) * amount;
      const pushY = (p.sin * x + p.cos * y) * amount - 11 * falloff;
      // A small sideways drift keeps suspended flecks moving within the brush.
      const drift = .21 * Math.sin(elapsed * p.speed * .14 + p.radius * 2);
      const tx = pushX - pushY * drift, ty = pushY + pushX * drift;
      // Exact critically damped spring. Each fleck remembers its velocity
      // when the pointer reverses, and returns to its own pixel on release.
      const speed = p.speed * (hit ? 1.8 : 1);
      const keep = Math.exp(-speed * dt);
      const ax = p.dx - tx, ay = p.dy - ty;
      const bx = (p.vx + speed * ax) * dt, by = (p.vy + speed * ay) * dt;
      p.dx = tx + (ax + bx) * keep;
      p.dy = ty + (ay + by) * keep;
      p.vx = (p.vx - speed * bx) * keep;
      p.vy = (p.vy - speed * by) * keep;
      if (!dt || (!hit && Math.abs(p.dx) + Math.abs(p.dy) < .07)) {
        p.dx = p.dy = p.vx = p.vy = 0;
      } else {
        p.lift = Math.min(1, Math.sqrt(p.dx * p.dx + p.dy * p.dy) / 19);
        moving.push(p);
      }
    }

    g.clearRect(0, 0, w, h);
    g.drawImage(base, 0, 0);
    // Lift small grains of the actual image, leaving the pixels between
    // them intact. Their openings close individually as they land.
    g.globalCompositeOperation = "destination-out";
    for (const p of moving) {
      g.globalAlpha = .72 * p.lift;
      g.beginPath();
      g.arc(p.x, p.y, cell * .41 * p.lift, 0, 2 * Math.PI);
      g.fill();
    }
    g.globalCompositeOperation = "source-over";
    g.globalAlpha = 1;
    // A sliver of the sticker's paper catches the light on the lifted edges.
    g.strokeStyle = "#fff5e978";
    for (const p of moving) {
      g.fillStyle = p.ink;
      g.lineWidth = 1.55 * p.lift;
      g.beginPath();
      g.arc(p.x + p.dx, p.y + p.dy, p.radius * p.lift, 0, 2 * Math.PI);
      g.fill();
      g.stroke();
    }
    return moving.length > 0;
  };
}
