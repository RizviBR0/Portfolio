import { ArrowUpRight } from "lucide-react";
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
  return (
    <header className="masthead">
      <Wordmark animated />
      <nav aria-label="Main">
        <button type="button" className="theme-toggle" aria-label="Toggle theme" title="Toggle theme"
          onPointerEnter={warmTheme} onFocus={warmTheme} onPointerDown={warmTheme}
          onClick={(event) => turnTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", event.currentTarget)} />
        <a href={home + "#projects"}>Work</a>
        <a href={home + "#about"}>About</a>
        <a className="ink-button" href={profileLinks.resume} target="_blank" rel="noreferrer">
          Resume <ArrowUpRight size={16} aria-hidden />
        </a>
      </nav>
    </header>
  );
}
