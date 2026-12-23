import { useState } from "react";
import { ArrowUpRight, MoonStar, Sun } from "lucide-react";
import { profileLinks } from "../data/siteData";
import { AnimatedMark } from "./AnimatedMark";
import { turnTheme, warmTheme } from "../vendor/liquid-glass/theme";

export function Wordmark({ animated = false }: { animated?: boolean }) {
  return (
    <a className="wordmark" href="/" aria-label="Sabbir Rizvi, home">
      {animated ? <AnimatedMark /> : <img className="brand-mark" src="/mark.svg" alt="" width="35" height="35" />}
      Sabbir Rizvi
    </a>
  );
}

export function Navbar() {
  const home = window.location.pathname === "/" ? "" : "/";
  const [icon, setIcon] = useState(document.documentElement.dataset.theme);
  return (
    <header className="masthead">
      <Wordmark animated />
      <nav aria-label="Main">
        <button type="button" className="theme-toggle" aria-label="Toggle theme" title="Toggle theme"
          onPointerEnter={warmTheme} onFocus={warmTheme} onPointerDown={warmTheme}
          data-icon={icon} aria-pressed={icon === "dark"}
          onClick={(event) => {
            const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
            // Start the icon during the sweep's lead-in, before the page changes.
            setIcon(next);
            turnTheme(next, event.currentTarget);
          }}>
          <Sun className="theme-icon theme-sun" strokeWidth={1.85} aria-hidden />
          <MoonStar className="theme-icon theme-moon" strokeWidth={1.85} aria-hidden />
        </button>
        <a href={home + "#projects"}>Work</a>
        <a href={home + "#about"}>About</a>
        <a href="/blog" aria-current={window.location.pathname.startsWith("/blog") ? "location" : undefined}>Blog</a>
        <a className="ink-button" href={profileLinks.resume} target="_blank" rel="noreferrer">
          Resume <ArrowUpRight size={16} aria-hidden />
        </a>
      </nav>
    </header>
  );
}
