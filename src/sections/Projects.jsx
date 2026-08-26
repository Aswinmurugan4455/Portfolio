import React from "react";
import ParticleTypography from "../components/ParticleTypography/ParticleTypography";
import ProjectCarousel from "../components/ProjectCarousel/ProjectCarousel";
import TiltCard from "../components/TiltCard/TiltCard";
import "./Projects.css";

const PROJECTS = [
  {
    label: "Automation Dashboard",
    description:
      "A simulated factory-floor monitoring dashboard — machines and stations with live status (running/idle/fault) and sensor-style values. React frontend with color-coded status cards, Django backend with a simulated live data feed.",
    tags: ["React", "Django", "Automation"],
  },
  {
    label: "BrokeLuxury",
    description:
      "A multi-page e-commerce concept site for a clothing brand — built end to end as a frontend web project.",
    tags: ["Web", "Frontend"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <span className="section-eyebrow section-eyebrow--on-black">Projects</span>
        <ParticleTypography text="PROJECTS" fontSize={110} gap={5} particleColor="#b6ff5c" />

        <p className="projects__hint">Drag, swipe, or use the arrows to browse.</p>

        <ProjectCarousel items={PROJECTS} />

        <div className="projects__list">
          {PROJECTS.map((p, i) => (
            <TiltCard key={p.label} className="projects__row" maxTilt={4}>
              <div className="projects__row-top">
                <span className="projects__row-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="projects__row-label">PROJECT</span>
                <span className="projects__row-live">
                  <span className="projects__row-dot" /> LIVE PROJECT
                </span>
              </div>
              <h4>{p.label}</h4>
              <p>{p.description}</p>
              <div className="projects__tags">
                {p.tags.map((t) => (
                  <span key={t} className="projects__tag">{t}</span>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
