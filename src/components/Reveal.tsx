import { useRef, type CSSProperties, type ReactNode } from "react";
import { useInView, useReducedMotion } from "framer-motion";

export function Reveal({ children, delay = 0, className = "" }: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, margin: "0px 0px -3% 0px" });
  const reduced = useReducedMotion();
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      data-visible={visible || reduced || undefined}
      style={{ "--delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
