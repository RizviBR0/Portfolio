import { useCallback, useEffect, useRef } from "react";
import { createPortrait } from "./portraitParticles";
import avatar from "../assets/avatar.webp";
import { ASCIIWake, type WakeFrame } from "../vendor/bencho/ASCIIWake";
import { clamp, H, W } from "../vendor/bencho/wake";

// The ten rounded petals echo the mark in the header. Let the ink thin out
// towards the rim, leaving a few rows of tiny dots outside the solid print.
function flower(x: number, y: number) {
  const angle = Math.atan2(y, x / 1.32);
  const edge = 116 + 6 * Math.cos(10 * (angle + .11));
  const radius = Math.hypot(x / 1.32, y);
  return .62 * clamp((edge + 6 - radius) / 58, 0, 1);
}

export function ParticlePortrait() {
  const face = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);
  const particles = useRef<ReturnType<typeof createPortrait>>(undefined);
  const tilt = useRef({ x: 0, y: 0 });
  const scale = useRef({ x: 168, y: 180 });

  useEffect(() => {
    const image = photo.current!;
    const canvas = overlay.current!;
    const prepare = () => { particles.current = createPortrait(image, canvas); };
    if (image.complete && image.naturalWidth) prepare();
    else image.addEventListener("load", prepare, { once: true });
    return () => {
      image.removeEventListener("load", prepare);
      particles.current = undefined;
    };
  }, []);

  useEffect(() => {
    const pose = face.current!;
    const canvas = pose.parentElement!.querySelector<HTMLCanvasElement>(".asc-canvas")!;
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

  const drawPortrait = useCallback(({ x, y, spread, hovering, dt }: WakeFrame) => {
    const pose = face.current;
    if (!pose || !particles.current) return;
    const u = x * W / (2 * scale.current.x);
    const v = y * H / (2 * scale.current.y);

    // Limit the total tilt, including diagonal movement, to four degrees.
    const direction = hovering ? 1 / Math.max(.58, Math.hypot(u, v)) : 0;
    const follow = dt ? 1 - Math.exp(-dt * (hovering ? 13 : 9)) : 1;
    const t = tilt.current;
    t.x += (u * direction - t.x) * follow;
    t.y += (v * direction - t.y) * follow;
    const tilting = Math.hypot(u * direction - t.x, v * direction - t.y) > .001;
    if (!tilting) {
      t.x = u * direction;
      t.y = v * direction;
    }
    const amount = Math.hypot(t.x, t.y);
    if (!amount) {
      t.x = t.y = 0;
      pose.style.transform = "";
    } else {
      pose.style.transform = `translate(${1.6 * t.x}%, ${1.48 * t.y}%) perspective(700px) rotate3d(${-t.y}, ${t.x}, 0, ${4 * amount}deg) rotate(-8deg)`;
    }

    // Offset the brush by the same travel, then undo the sticker's resting angle.
    const dx = u - .016 * t.x;
    const dy = v - .016 * t.y;
    const angle = 8 * Math.PI / 180;
    const px = dx * Math.cos(angle) - dy * Math.sin(angle);
    const py = dx * Math.sin(angle) + dy * Math.cos(angle);
    const floating = particles.current(px, py, spread, dt);
    return floating || tilting;
  }, []);

  return (
    <div className="portrait" aria-hidden="true">
      <ASCIIWake shape={flower} scatter glyphs="Dots" size={5.8} reach={25} pull={30}
        trail={.42} onFrame={drawPortrait} />
      <div ref={face} className="portrait-pose">
        <div className="portrait-art">
          <img ref={photo} src={avatar} alt="" draggable="false" fetchPriority="high" />
          <canvas ref={overlay} className="portrait-flecks" />
          <svg className="rays" viewBox="0 0 54 54" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
            <path d="M46 23 Q43 13 44 4 M30 32 Q21 18 10 14 M24 48 Q14 44 5 45" />
          </svg>
        </div>
      </div>
    </div>
  );
}
