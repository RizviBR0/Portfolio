import { useCallback, useEffect, useRef } from "react";
import avatar from "../assets/avatar.webp";
import { ASCIIWake, type WakeFrame } from "../vendor/bencho/ASCIIWake";
import { clamp, hash, H, W } from "../vendor/bencho/wake";

// The ten rounded petals echo the mark in the header. Let the ink thin out
// towards the rim, leaving a few rows of tiny dots outside the solid print.
function flower(x: number, y: number) {
  const angle = Math.atan2(y, x / 1.32);
  const edge = 94 + 10 * Math.cos(10 * (angle + .11));
  const radius = Math.hypot(x / 1.32, y);
  return 1.68 * clamp((edge + 5 - radius) / 24, 0, 1);
}

function samplePortrait(image: HTMLImageElement) {
  // Give every visible sample a permanent home and flight path. Moving the
  // pointer back mid-flight retraces the same paths without reseeding them.
  const sample = document.createElement("canvas");
  sample.width = 96;
  sample.height = Math.round(sample.width * image.naturalHeight / image.naturalWidth);
  const context = sample.getContext("2d");
  if (!context) return [];
  const { width, height } = sample;
  context.drawImage(image, 0, 0, width, height);
  const pixels = context.getImageData(0, 0, width, height).data;
  const flecks = [];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const k = y * width + x;
      if (pixels[k * 4 + 3] < 100) continue;
      const u = (x + .5 - width / 2) / width;
      const v = (y + .5 - height / 2) / width;
      flecks.push({
        u, v,
        twist: (hash(k, 7) - .5) * 1.6,
        travel: 7 + hash(k, 6) * 17,
        radius: .45 + hash(k, 8) * .9,
        ink: `rgb(${pixels[k * 4]} ${pixels[k * 4 + 1]} ${pixels[k * 4 + 2]})`,
      });
    }
  }
  return flecks;
}

export function ParticlePortrait() {
  const face = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);
  const particles = useRef<ReturnType<typeof samplePortrait>>([]);
  const scale = useRef({ x: 168, y: 180 });

  useEffect(() => {
    const pose = face.current!;
    const canvas = pose.parentElement!.querySelector("canvas")!;
    const observer = new ResizeObserver(() => {
      // Map the resting image to the canvas even on a short, wide card.
      if (!canvas.clientWidth || !canvas.clientHeight) return;
      scale.current = {
        x: pose.offsetWidth * W / canvas.clientWidth,
        y: pose.offsetWidth * H / canvas.clientHeight,
      };
    });
    observer.observe(pose);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  const drawPortrait = useCallback((_: CanvasRenderingContext2D, { x, y, spread }: WakeFrame) => {
    const ctx = overlay.current?.getContext("2d");
    const image = face.current?.querySelector("img");
    if (!ctx || !image) return;
    ctx.setTransform(2, 0, 0, 2, 240, 256);
    ctx.clearRect(-120, -128, 240, 256);
    // Undo the sticker's tilt so the opening stays under the pointer.
    const dx = x * W / (2 * scale.current.x);
    const dy = y * H / (2 * scale.current.y);
    const angle = 8 * Math.PI / 180;
    const px = dx * Math.cos(angle) - dy * Math.sin(angle);
    const py = dx * Math.sin(angle) + dy * Math.cos(angle);
    const radius = .15 * spread;
    if (!radius || Math.abs(px) > .65 || Math.abs(py) > .7) {
      image.style.maskImage = "";
      return;
    }

    // Feather just the touched patch. All other pixels stay at full resolution.
    const center = `${50 + px * 100}% ${50 + py * 100 / 1.082}%`;
    const extent = `${radius * 100}% ${radius * 100 / 1.082}%`;
    image.style.maskImage = `radial-gradient(ellipse ${extent} at ${center}, #0002 0%, #0005 30%, black 100%)`;
    for (const dot of particles.current) {
      const u = dot.u - px, v = dot.v - py;
      const d = Math.hypot(u, v);
      if (d >= radius) continue;
      const t = 1 - d / radius;
      const weight = t * t * (3 - 2 * t);
      const direction = Math.atan2(v, u) + dot.twist;
      const travel = weight * dot.travel * spread;
      ctx.globalAlpha = Math.min(1, weight * 2) * spread;
      ctx.fillStyle = dot.ink;
      ctx.beginPath();
      ctx.arc(dot.u * 200 + Math.cos(direction) * travel,
        dot.v * 200 + Math.sin(direction) * travel, dot.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }, []);

  return (
    <div className="portrait" aria-hidden="true">
      <ASCIIWake shape={flower} scatter glyphs="Dots" size={6.5} reach={25} pull={30}
        trail={.35} onFrame={drawPortrait} />
      <div ref={face} className="portrait-pose">
        <div className="portrait-art">
          <img src={avatar} alt="" draggable="false" fetchPriority="high"
            onLoad={(e) => { particles.current = samplePortrait(e.currentTarget); }} />
          <canvas ref={overlay} width="480" height="512" className="portrait-flecks" />
          <svg className="rays" viewBox="0 0 54 54" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
            <path d="M46 23 Q43 13 44 4 M30 32 Q21 18 10 14 M24 48 Q14 44 5 45" />
          </svg>
        </div>
      </div>
    </div>
  );
}
