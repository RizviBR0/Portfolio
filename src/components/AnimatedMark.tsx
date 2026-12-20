import { useEffect, useRef } from "react";

export function AnimatedMark() {
  const mark = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!mark.current?.parentElement) return;
    const logo = mark.current;
    const link = mark.current.parentElement;

    const eyes = logo.querySelectorAll("ellipse");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const ease = getComputedStyle(logo).getPropertyValue("--ease").trim();
    let timer: number;
    let visible = false;
    let first = true;
    let lastTurn = 0;
    let lastGreeting = -Infinity;

    function blink(twice: boolean) {
      const squeeze = [1, 0.09, 0.09, 1];
      const heights = twice ? [...squeeze, 1, 1, ...squeeze] : squeeze;
      eyes.forEach((eye, i) => {
        eye.animate(heights.map((height) => ({ transform: `scaleY(${height})` })), {
          duration: twice ? 500 : 160, delay: i * 12, easing: "linear",
        });
      });
    }

    function turn(angle: number, delay: number) {
      logo.animate([
        { transform: "rotate(0deg)", easing: ease },
        { transform: `rotate(${angle}deg)`, offset: .32, easing: ease },
        { transform: `rotate(${angle * .84}deg)`, offset: .55, easing: ease },
        { transform: `rotate(${-angle * .12}deg)`, offset: .86, easing: ease },
        { transform: "rotate(0deg)" },
      ], { duration: 1100, delay });
    }

    // Let the face rest between gestures. A double blink gets its own beat.
    function idle() {
      const twice = !first && Math.random() < .2;
      blink(twice);
      if (first || (!twice && (lastTurn >= 2 || Math.random() < .43))) {
        const sign = first || Math.random() < .56 ? 1 : -1;
        turn(sign * (12 + Math.random() * 13), 220 + Math.random() * 310);
        lastTurn = 0;
      } else {
        lastTurn++;
      }
      first = false;
      timer = window.setTimeout(idle, 2500 + Math.random() * 3900);
    }

    function stop() {
      window.clearTimeout(timer);
      logo.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
    }

    function schedule() {
      stop();
      if (visible && !document.hidden && !reduce.matches) {
        timer = window.setTimeout(idle, first ? 1450 : 1800 + Math.random() * 2000);
      }
    }

    function greet(event: PointerEvent) {
      if (reduce.matches || !fine.matches || event.pointerType === "touch") return;
      if (performance.now() - lastGreeting < 1500 || logo.getAnimations({ subtree: true }).length) return;
      lastGreeting = performance.now();
      window.clearTimeout(timer);
      blink(false);
      turn(26, 80);
      timer = window.setTimeout(idle, 3200 + Math.random() * 1700);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(logo);
    link.addEventListener("pointerenter", greet);
    document.addEventListener("visibilitychange", schedule);
    reduce.addEventListener("change", schedule);
    return () => {
      stop();
      observer.disconnect();
      link.removeEventListener("pointerenter", greet);
      document.removeEventListener("visibilitychange", schedule);
      reduce.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <svg ref={mark} className="brand-mark" width="35" height="35" viewBox="0 0 64 64" aria-hidden="true">
      <g transform="rotate(-12 32 32)" fill="#080709">
        {[0, 36, 72, 108, 144].map((angle) => (
          <rect key={angle} x="23" width="18" height="64" rx="9" transform={`rotate(${angle} 32 32)`} />
        ))}
        <ellipse cx="26" cy="31" rx="3.4" ry="7.8" fill="white" />
        <ellipse cx="39" cy="31" rx="3.4" ry="7.8" fill="white" />
      </g>
    </svg>
  );
}
