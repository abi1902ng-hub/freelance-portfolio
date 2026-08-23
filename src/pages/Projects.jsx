import { useEffect, useState } from "react";
import ScrollReveal from "../components/ScrollReveal";
import ProjectCard from "../components/ProjectCard";
import Button from "../components/Button";
import DrawnArrow from "../components/DrawnArrow";
import { projects } from "../data/projects";
import "./Projects.css";

export default function Projects() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="projects-page container">
      <div className={`projects-header ${loaded ? "is-in" : ""}`}>
        <span className="eyebrow">Projects</span>
        <div className="projects-doodle">
          <DrawnArrow variant="swoop" delay={600} />
        </div>
        <h1 className="projects-heading">Projects</h1>
        <p className="projects-sub">
          A dedicated space for the work I build. Project details are added
          here as they&rsquo;re ready to share.
        </p>
      </div>

      {projects.length > 0 ? (
        <div className="projects-grid">
          {projects.map((project, i) => (
            <ScrollReveal key={project.title} delay={i * 80}>
              <ProjectCard index={i + 1} {...project} />
            </ScrollReveal>
          ))}
        </div>
      ) : (
        <ScrollReveal as="div" className="projects-empty">
          <div className="empty-icon">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
              <path d="M3 9h18M8 14h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <h3>Projects are being lined up</h3>
          <p>
            This space is ready to showcase real work as soon as it&rsquo;s
            added. Check back soon, or get in touch if you&rsquo;d like to be
            the first.
          </p>
          <Button to="/contact" variant="ghost">
            Get in touch
          </Button>
        </ScrollReveal>
      )}
    </section>
  );
}
