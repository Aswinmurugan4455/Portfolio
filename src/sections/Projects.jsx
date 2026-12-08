import { useEffect, useState } from "react";
import ParticleTypography from "../components/ParticleTypography/ParticleTypography";
import "./Projects.css";

const ROBOT_PROJECT = {
  label: "In-House 5-Axis Robot",
  description:
    "At ICA, I led the wiring and PLC programming for an in-house 5-axis robot. I integrated DVP16SP I/O with the custom robot controller, wired the servo drive CN1 connectors, and terminated wiring on DIN-rail terminals.",
  tags: ["PLC", "Wiring", "Robotics"],
};

const DASHBOARD_CONCEPT = {
  label: "Automation Dashboard Concept",
  description:
    "I’d like to build a dashboard for monitoring a simulated factory floor. The idea is to use React to show machine statuses and sensor readings from a simulated Django data feed.",
  tags: ["React", "Django", "Automation"],
  tagsLabel: "Planned technologies",
};

const OTHER_PROJECTS = [
  {
    label: "BrokeLuxury",
    description: "A multi-page e-commerce concept site for a clothing brand.",
    tags: ["Web", "Frontend"],
  },
  {
    label: "Tip Calculator",
    description: "A browser-based tip calculator built during a full-stack development course.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
];

function ProjectCard({ project, children }) {
  return (
    <article className="projects__card panel">
      <h3>{project.label}</h3>
      <p>{project.description}</p>
      {children}
      <ul className="projects__tags" aria-label={project.tagsLabel ?? "Technologies"}>
        {project.tags.map((tag) => (
          <li key={tag} className="projects__tag">{tag}</li>
        ))}
      </ul>
    </article>
  );
}

function DashboardPreview() {
  return (
    <figure className="projects__preview">
      <figcaption>Proposed machine status display</figcaption>
      <ul>
        <li><span>Station A</span><strong className="projects__status--running">Running</strong></li>
        <li><span>Station B</span><strong className="projects__status--idle">Idle</strong></li>
        <li><span>Station C</span><strong className="projects__status--fault">Fault</strong></li>
      </ul>
    </figure>
  );
}

export default function Projects() {
  const [showParticles, setShowParticles] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setShowParticles(!motion.matches);

    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);
  return (
    <section id="projects" className="projects" aria-labelledby="projects-heading">
      <div className="container">
        <h2 id="projects-heading" className={showParticles ? "projects__heading--visually-hidden" : undefined}>Projects</h2>
        {showParticles && (
          <div aria-hidden="true">
            <ParticleTypography text="PROJECTS" fontSize={110} gap={5} particleColor="#b6ff5c" />
          </div>
        )}
        <div className="projects__grid projects__grid--featured">
          <ProjectCard project={ROBOT_PROJECT} />
          <ProjectCard project={DASHBOARD_CONCEPT}>
            <DashboardPreview />
          </ProjectCard>
        </div>

        <h2 className="projects__more">More Projects</h2>
        <div className="projects__grid">
          {OTHER_PROJECTS.map((project) => (
            <ProjectCard key={project.label} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
