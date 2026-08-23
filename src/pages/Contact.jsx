import { useEffect, useState } from "react";
import Button from "../components/Button";
import DrawnArrow from "../components/DrawnArrow";
import {
  WHATSAPP_URL,
  WHATSAPP_DISPLAY,
  EMAIL,
  EMAIL_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
} from "../data/contact";
import "./Contact.css";

export default function Contact() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="contact-page container">
      <div className={`contact-header ${loaded ? "is-in" : ""}`}>
        <span className="eyebrow">Contact</span>
        <h1 className="contact-heading">
          Let&rsquo;s build <span className="gradient-text">something.</span>
        </h1>
        <div className="contact-doodle">
          <DrawnArrow variant="loop" delay={650} withHead={false} />
        </div>
      </div>

      <div className={`contact-card ${loaded ? "is-in" : ""}`}>
        <div className="contact-methods">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="contact-method">
            <span className="method-icon whatsapp-icon">
              <WhatsAppIcon />
            </span>
            <span>
              <p className="method-label">WhatsApp</p>
              <p className="method-value">{WHATSAPP_DISPLAY}</p>
            </span>
          </a>

          <a href={EMAIL_URL} className="contact-method">
            <span className="method-icon email-icon">
              <EmailIcon />
            </span>
            <span>
              <p className="method-label">Email</p>
              <p className="method-value">{EMAIL}</p>
            </span>
          </a>
        </div>

        <div className="contact-socials">
          <p className="socials-label">Follow me on</p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="social-row">
            <span className="social-icon instagram-icon">
              <InstagramIcon />
            </span>
            Instagram
            <ArrowRight />
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="social-row">
            <span className="social-icon linkedin-icon">
              <LinkedInIcon />
            </span>
            LinkedIn
            <ArrowRight />
          </a>
        </div>
      </div>

      <div className={`contact-cta ${loaded ? "is-in" : ""}`}>
        <Button href={WHATSAPP_URL} variant="primary" className="contact-cta-btn">
          Book a Call
          <WhatsAppIcon small />
        </Button>
        <p className="contact-cta-hint">Opens WhatsApp</p>
      </div>
    </section>
  );
}

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="social-arrow">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppIcon({ small }) {
  return (
    <svg width={small ? 16 : 20} height={small ? 16 : 20} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.02 2C6.5 2 2.02 6.48 2.02 12c0 1.85.5 3.58 1.36 5.07L2 22l5.07-1.33A9.94 9.94 0 0012.02 22C17.54 22 22 17.52 22 12S17.54 2 12.02 2zm0 2c4.42 0 8 3.58 8 8s-3.58 8-8 8a7.94 7.94 0 01-4.06-1.11l-.29-.17-3.01.79.8-2.93-.19-.3A7.93 7.93 0 014.02 12c0-4.42 3.58-8 8-8zm-2.1 4.3c-.18 0-.47.07-.72.34-.24.27-.94.92-.94 2.24s.96 2.6 1.1 2.78c.13.18 1.87 2.86 4.53 3.9 2.21.87 2.66.7 3.14.65.48-.04 1.55-.63 1.77-1.24.22-.6.22-1.12.15-1.24-.06-.11-.24-.18-.5-.31-.27-.13-1.55-.77-1.79-.86-.24-.09-.42-.13-.6.13-.18.27-.68.86-.84 1.04-.15.18-.31.2-.57.07-.27-.13-1.13-.42-2.15-1.34-.8-.71-1.33-1.6-1.49-1.86-.15-.27-.02-.42.12-.55.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.05-.34-.02-.47-.07-.13-.6-1.5-.85-2.05-.21-.48-.44-.47-.6-.48z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 10.5v6M8 7.8v.01M12 16.5v-3.6c0-1.2.9-2.1 2-2.1s2 .9 2 2.1v3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
