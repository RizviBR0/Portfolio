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
        <h2>Sabbir Rizvi</h2>
        <p>Product Engineer</p>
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
    <div className="hero">
      <Navbar />
      <section className="intro" aria-label="Introduction">
        <h1>
          <span>I design and</span>{" "}
          <span>build apps for</span>{" "}
          <span><em>web &amp; mobile.</em></span>
        </h1>
        <p>Co-Founder &amp; Head of Engineering at{" "}
          <a href={profileLinks.arohon} target="_blank" rel="noreferrer">Arohon</a>.<br />
          Based in Dhaka, Bangladesh. <a href="/services">View services</a>
        </p>
      </section>
      <ProfileCard />
    </div>
  );
}
