import { useRef, useState } from "react";
import { Shuffle } from "lucide-react";
import { Navbar } from "./Navbar";
import { CardPrint } from "./CardPrint";
import { ParticlePortrait } from "./ParticlePortrait";
import { ContactButton, CopyEmail, GlassControl } from "./Contact";
import { profileLinks } from "../data/siteData";

function ProfileCard() {
  const shuffle = useRef<(() => string) | null>(null);
  const [announcement, setAnnouncement] = useState("");

  return (
    <section className="profile-card" aria-label="Contact Sabbir">
      <div className="card-scene">
        <CardPrint shuffleRef={shuffle} />
        <div className="card-tools">
          <span className="availability">Available for work</span>
          <GlassControl className="glass-shuffle" label="Shuffle card colors" tint={.45}
            onClick={() => { if (shuffle.current) setAnnouncement(shuffle.current() + " card"); }}>
            <Shuffle size={18} aria-hidden />
          </GlassControl>
          <span className="sr-only" role="status">{announcement}</span>
        </div>
        <ParticlePortrait />
      </div>
      <div className="identity">
        <h2 style={{ fontSize: "clamp(23px, 10.1cqw, 39px)" }}>Sabbir Hossain Rizvi</h2>
        <p>Full-Stack Product Engineer</p>
      </div>
      <div className="card-actions">
        <ContactButton />
        <CopyEmail glass />
      </div>
    </section>
  );
}

export function HeroSection() {
  return (
    <div className="hero" style={{ rowGap: "clamp(0px, calc(100vw - 760px), 34px)" }}>
      <Navbar />
      <section className="intro" aria-label="Introduction" style={{ containerType: "inline-size" }}>
        <h1 style={{ fontSize: "min(13cqw, 87px)" }}>
          <span>I build the</span>{" "}
          <span>apps on both</span>{" "}
          <span><em>sides of a ride.</em></span>
        </h1>
        <p>I’m Sabbir, a product engineer in Dhaka. I build Arohon’s rider and driver apps and checkout at Flexpoint.</p>
        <div className="case-actions" style={{ marginTop: "1.35rem", gap: "0.85rem 1.2rem" }}>
          <a className="ink-button" href="/projects/arohon">See how a ride works</a>
          <a className="text-link" href={profileLinks.resume} target="_blank" rel="noreferrer">View résumé</a>
          <a className="text-link" href="/services">Hire me for a project</a>
        </div>
      </section>
      <ProfileCard />
    </div>
  );
}
