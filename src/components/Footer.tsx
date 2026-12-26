import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { email, profileLinks } from "../data/siteData";
import { CopyEmail } from "./Contact";
import { Reveal } from "./Reveal";
import { Wordmark } from "./Navbar";
import { CardPrint } from "./CardPrint";

const dhakaTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Dhaka", hour: "numeric", minute: "2-digit",
});

function LocalTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(timer);
  }, []);
  return <span>Dhaka, Bangladesh <time dateTime={now.toISOString()}>{dhakaTime.format(now)}</time></span>;
}

export function Footer() {
  return (
    <footer id="contact">
      <div className="outro">
        <CardPrint footer />
        <Reveal><h2>Let’s work <em>together.</em></h2></Reveal>
        <div className="email-line"><a href={profileLinks.email}>{email}</a><CopyEmail /></div>
        <div className="socials">
          <a href={profileLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight aria-hidden /></a>
          <a href={profileLinks.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight aria-hidden /></a>
          <a href="https://dribbble.com/RizviBR0" target="_blank" rel="noreferrer">Dribbble <ArrowUpRight aria-hidden size={16} /></a>
          <a href={profileLinks.whatsapp} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight aria-hidden /></a>
        </div>
      </div>
      <div className="colophon">
        <Wordmark animated />
        <LocalTime />
        <a className="text-link" href="#top">Back to top <ArrowUp size={16} aria-hidden /></a>
      </div>
    </footer>
  );
}
