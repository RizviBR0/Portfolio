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

declare global {
  interface Window {
    LinquoWidget?: { open: () => void };
  }
}

function Chat() {
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  function open() {
    if (window.LinquoWidget) return window.LinquoWidget.open();
    setStatus("loading");
    const script = document.createElement("script");
    script.id = "linquo";
    script.src = "https://admin.linquo.app/widget.js?id=0cf23668-bd6f-455a-b667-9995ef732465";
    script.onerror = () => {
      setStatus("error");
      script.remove();
    };
    document.body.append(script);
  }

  useEffect(() => {
    if (status === "idle" || status === "error") return;
    // The script exposes open() before it has finished loading the organization.
    const timeout = status === "loading" ? window.setTimeout(() => setStatus("error"), 12000) : undefined;
    function checkWidget() {
      const bubble = document.getElementById("linquo-chat-bubble");
      if (bubble && !bubble.hasAttribute("aria-label")) {
        bubble.setAttribute("role", "button");
        bubble.tabIndex = 0;
        bubble.setAttribute("aria-label", "Toggle portfolio chat");
        bubble.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            bubble.click();
          }
        });
      }
      if (bubble && status === "loading" && window.LinquoWidget) {
        window.LinquoWidget.open();
        setStatus("ready");
      }
      const frame = document.querySelector<HTMLIFrameElement>("#linquo-widget iframe");
      if (frame && !frame.title) frame.title = "Chat with Sabbir Rizvi";
      if (frame && bubble) observer.disconnect();
    }
    const observer = new MutationObserver(checkWidget);
    observer.observe(document.body, { childList: true, subtree: true });
    checkWidget();
    return () => {
      window.clearTimeout(timeout);
      observer.disconnect();
    };
  }, [status]);
  return status === "error" ? (
    <a href={profileLinks.email}>Chat unavailable. Email me</a>
  ) : (
    <button type="button" disabled={status === "loading"} onClick={open}>
      {status === "loading" ? "Opening…" : "Live chat"}
    </button>
  );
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
          <a href={profileLinks.whatsapp} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight aria-hidden /></a>
          <Chat />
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
