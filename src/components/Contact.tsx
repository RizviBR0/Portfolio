import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, X } from "lucide-react";
import { RiGithubFill, RiLinkedinBoxFill, RiWhatsappLine } from "@remixicon/react";
import { email, profileLinks } from "../data/siteData";

const GlassButton = lazy(() => import("../vendor/liquid-glass/glass-button"));

export function GlassControl({ label, children, className, onClick, tint = .12 }: {
  label: string;
  children: ReactNode;
  className: string;
  onClick: () => void;
  tint?: number;
}) {
  const reduced = useReducedMotion();
  const props = { "aria-label": label, title: label, onClick, className: "glass-control " + className };
  const fallback = <button type="button" {...props}>{children}</button>;
  if (reduced) return fallback;
  return (
    <Suspense fallback={fallback}>
      <GlassButton {...props} pull={false} tint={tint} tempo="quick" backdrop=".profile-card" live>
        {children}
      </GlassButton>
    </Suspense>
  );
}

export function CopyEmail({ glass = false }: { glass?: boolean }) {
  const [message, setMessage] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied");
    } catch {
      setMessage(email);
    }
    timer.current = window.setTimeout(() => setMessage(""), 3000);
  }

  const icon = message === "Email copied" ? <Check aria-hidden /> : <Copy aria-hidden />;
  return (
    <span className="copy-wrap">
      {glass ? (
        <GlassControl label="Copy email address" className="glass-copy rounded-xl" onClick={copy}>
          {icon}
        </GlassControl>
      ) : (
        <button type="button" className="copy" onClick={copy} aria-label="Copy email address" title="Copy email address">
          {icon}
        </button>
      )}
      <span className="copy-feedback" role="status">{message}</span>
    </span>
  );
}

export function ContactButton() {
  const modal = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="contact-button" aria-haspopup="dialog" onClick={() => modal.current?.showModal()}>
        Get in touch <ArrowUpRight size={21} aria-hidden />
      </button>
      {createPortal(<dialog ref={modal} className="contact-modal" aria-labelledby="contact-title"
        onClick={(e) => { if (e.target === modal.current) modal.current.close(); }}>
        <div>
          <button type="button" className="close-button" aria-label="Close contact details" onClick={() => modal.current?.close()}>
            <X size={20} aria-hidden />
          </button>
          <h2 id="contact-title">Let’s <em>talk.</em></h2>
          <p>I’m open to product engineering roles and contract work on web and mobile apps.</p>
          <div className="email-line">
            <a href={profileLinks.email}><Mail aria-hidden size={21} />{email}</a>
            <CopyEmail />
          </div>
          <a className="contact-link" href={profileLinks.linkedin} target="_blank" rel="noreferrer">
            <RiLinkedinBoxFill aria-hidden />LinkedIn <ArrowUpRight aria-hidden size={19} />
          </a>
          <a className="contact-link" href={profileLinks.whatsapp} target="_blank" rel="noreferrer">
            <RiWhatsappLine aria-hidden />WhatsApp <ArrowUpRight aria-hidden size={19} />
          </a>
          <a className="contact-link" href={profileLinks.github} target="_blank" rel="noreferrer">
            <RiGithubFill aria-hidden />GitHub <ArrowUpRight aria-hidden size={19} />
          </a>
        </div>
      </dialog>, document.body)}
    </>
  );
}
