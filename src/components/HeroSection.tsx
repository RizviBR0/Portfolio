import { useState } from "react";
import { Shuffle } from "lucide-react";
import { Navbar } from "./Navbar";
import { ParticlePortrait } from "./ParticlePortrait";
import { ContactButton, CopyEmail, GlassControl } from "./Contact";
import { profileLinks } from "../data/siteData";

const editions = ["Mango", "Bluebell", "Rose", "Mint"];

function ProfileCard() {
  const [turn, setTurn] = useState(0);
  const edition = editions[turn % editions.length];

  return (
    <section className="profile-card" aria-label="Contact Sabbir" data-edition={edition}
      onTransitionEnd={(event) => {
        if (event.target !== event.currentTarget || event.propertyName !== "background-color") return;
        event.currentTarget.querySelectorAll("[data-glass-host]").forEach((host) => {
          host.dispatchEvent(new Event("glass-measure"));
        });
      }}>
      <div className="card-tools">
        <span className="availability">Available for work</span>
        <GlassControl className="glass-shuffle" label="Shuffle card colors"
          onClick={() => setTurn((value) => value + 1)}>
          <Shuffle size={18} aria-hidden />
        </GlassControl>
        <span className="sr-only" role="status">{edition} card</span>
      </div>
      <ParticlePortrait key={edition} />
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
          Based in Dhaka, Bangladesh.
        </p>
      </section>
      <ProfileCard />
    </div>
  );
}
