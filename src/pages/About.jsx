import { useEffect, useState } from "react";
import ScrollReveal from "../components/ScrollReveal";
import DrawnArrow from "../components/DrawnArrow";
import "./About.css";

const TRAITS = [
  { title: "Clean Design", desc: "Simple & modern interfaces" },
  { title: "User Focused", desc: "Design that puts your users first" },
  { title: "Responsive", desc: "Looks great on all devices" },
  { title: "Performance", desc: "Fast, optimized & reliable" },
];

export default function About() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="about container">
      <div className="about-grid">
        <div className={`about-copy ${loaded ? "is-in" : ""}`}>
          <span className="eyebrow">About Me</span>
          <h1 className="about-heading">
            Hi, I&rsquo;m <span className="gradient-text">Abinaya.</span>
          </h1>
          <p className="about-lead">
            I&rsquo;m a college student. I build websites for businesses to
            communicate what they offer, and make it easy for customers to
            take action.
          </p>
          <p className="about-body">
            From a simple landing page to a complete business website, I
            focus on clean design, smooth user experience, responsiveness.
          </p>

          <ScrollReveal as="div" className="traits">
            {TRAITS.map((trait) => (
              <div className="trait" key={trait.title}>
                <p className="trait-title">{trait.title}</p>
                <p className="trait-desc">{trait.desc}</p>
              </div>
            ))}
          </ScrollReveal>
        </div>

        <div className={`about-visual ${loaded ? "is-in" : ""}`}>
          <div className="about-photo-card">
            <div className="about-photo-glow" />
            <div className="about-photo-frame">
              <CodeGlyph />
            </div>
          </div>
          <p className="about-caption">Turning ideas into websites people love. ♥</p>
          <div className="about-doodle">
            <DrawnArrow variant="loop" delay={700} withHead={false} />
          </div>
        </div>
      </div>
    </section>
  );
}

function CodeGlyph() {
  return (
    <svg viewBox="0 0 200 140" fill="none" className="code-glyph">
      <rect x="1" y="1" width="198" height="138" rx="12" stroke="var(--border-strong)" strokeWidth="1" />
      <path d="M30 40 L18 55 L30 70" stroke="var(--accent-2)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M70 40 L82 55 L70 70" stroke="var(--accent-2)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="60" y1="34" x2="50" y2="76" stroke="var(--accent-1)" strokeWidth="3" strokeLinecap="round" />
      <line x1="112" y1="48" x2="172" y2="48" stroke="rgba(243,241,250,0.25)" strokeWidth="4" strokeLinecap="round" />
      <line x1="112" y1="62" x2="150" y2="62" stroke="rgba(243,241,250,0.15)" strokeWidth="4" strokeLinecap="round" />
      <line x1="112" y1="76" x2="165" y2="76" stroke="rgba(243,241,250,0.15)" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
