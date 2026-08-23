import { useEffect, useState } from "react";
import Button from "../components/Button";
import DrawnArrow from "../components/DrawnArrow";
import ScrollReveal from "../components/ScrollReveal";
import "./Home.css";

const HIGHLIGHTS = [
  { title: "Clean Design", desc: "Looks that connect" },
  { title: "Smooth Experience", desc: "Built for real users" },
  { title: "Responsive", desc: "Perfect on every device" },
  { title: "Results Focused", desc: "Designed to convert" },
];

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className={`hero-copy ${loaded ? "is-in" : ""}`}>
            <h1 className="hero-heading">
              Your Content,
              <br />
              <span className="gradient-text">My Design.</span>
            </h1>
            <p className="hero-desc">
              You know your business. I&rsquo;ll turn what you have to say
              into a website people actually want to explore.
            </p>
            <div className="hero-actions">
              <Button to="/projects" variant="primary">
                Show Me Your Projects
                <ArrowRight />
              </Button>
              <Button to="/contact" variant="ghost">
                Just Build a Website Already! ⚡
              </Button>
            </div>
          </div>

          <div className={`hero-visual ${loaded ? "is-in" : ""}`}>
            <div className="mock-arrow mock-arrow-1">
              <DrawnArrow variant="curve" delay={650} />
            </div>
            <div className="mockup-card">
              <div className="mockup-topbar">
                <span />
                <span />
                <span />
                <div className="mockup-tabs">
                  <em>Home</em>
                  <em>About</em>
                  <em>Projects</em>
                  <em>Contact</em>
                </div>
              </div>
              <div className="mockup-body">
                <p className="mockup-label">Crafting</p>
                <h3 className="mockup-title gradient-text">
                  Digital Experiences
                  <br />
                  That Matter.
                </h3>
              </div>
            </div>
            <div className="sparkle sparkle-1">✦</div>
          </div>
        </div>

        <ScrollReveal as="div" className="highlights container">
          {HIGHLIGHTS.map((item, i) => (
            <div className="highlight" key={item.title}>
              <span className="highlight-icon">{ICONS[i]}</span>
              <div>
                <p className="highlight-title">{item.title}</p>
                <p className="highlight-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </ScrollReveal>

        <div className="scroll-hint">
          <span className="scroll-dot" />
          Scroll to explore
        </div>
      </section>
    </>
  );
}

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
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

const ICONS = [
  <svg key="1" width="18" height="18" viewBox="0 0 20 20" fill="none">
    <path d="M3 10l5 5L17 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="2" width="18" height="18" viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.6" />
    <path d="M10 6v4l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>,
  <svg key="3" width="18" height="18" viewBox="0 0 20 20" fill="none">
    <rect x="3" y="4" width="14" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
    <path d="M7 17h6M10 13v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>,
  <svg key="4" width="18" height="18" viewBox="0 0 20 20" fill="none">
    <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>,
];
