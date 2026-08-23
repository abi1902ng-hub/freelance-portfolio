import { Link } from "react-router-dom";
import {
  NAV_LINKS,
  WHATSAPP_URL,
  WHATSAPP_DISPLAY,
  EMAIL,
  EMAIL_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
} from "../data/contact";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="brand">
            A<span className="brand-dot">.</span>
          </Link>
          <p className="footer-tagline">Your Content, My Design.</p>
        </div>

        <nav className="footer-links">
          {NAV_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="footer-link">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="footer-contact">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="footer-link">
            {WHATSAPP_DISPLAY}
          </a>
          <a href={EMAIL_URL} className="footer-link">
            {EMAIL}
          </a>
          <div className="footer-socials">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="footer-link">
              Instagram
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="footer-link">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
