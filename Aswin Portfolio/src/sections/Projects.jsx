import { useEffect, useState } from "react";
import ParticleTypography from "../components/ParticleTypography/ParticleTypography";
import "./Projects.css";

const PROJECTS = [
  {
    label: "AswinBot Omni",
    status: "In development",
    description:
      "A ROS 2 Mecanum-wheel warehouse robot project. The current work focuses on reusable URDF/Xacro geometry, continuous wheel and roller joints, TF2 and RViz2 visualization. Earlier AswinBot milestones include ROS 2 communication, robot modeling, and simulated LiDAR and camera integration.",
    tags: ["ROS 2 Humble", "Python", "URDF/Xacro", "TF2", "RViz2", "Gazebo"],
    url: "https://github.com/Aswinmurugan4455/ros2-robotics-learning",
  },
  {
    label: "Automatic Bottle Filling Station",
    status: "Simulation completed · 12/12 FAT tests passed",
    description:
      "Delta DVP-ES2 ladder logic for an automatic ten-bottle batch filling station, with conveyor and valve sequencing, a three-second filling cycle, duplicate-fill prevention, manual stop and controlled restart. Validated in ISPSoft and COMMGR simulation.",
    tags: ["Delta DVP-ES2", "ISPSoft", "COMMGR", "Ladder Logic", "SET/RST", "FAT"],
    url: "https://github.com/Aswinmurugan4455/Industrial-PLC-HMI-Automation",
  },
];

function ProjectCard({ project }) {
  return (
    <article className="projects__card panel">
      <h3>{project.label}</h3>
      <span className="projects__status">{project.status}</span>
      <p>{project.description}</p>
      <ul className="projects__tags" aria-label="Technologies">
        {project.tags.map((tag) => (
          <li key={tag} className="projects__tag">{tag}</li>
        ))}
      </ul>
      <a className="btn btn--outline-white projects__link" href={project.url}
        target="_blank" rel="noopener noreferrer">
        View on GitHub →
      </a>
    </article>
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
          {PROJECTS.map((project) => (
            <ProjectCard key={project.label} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
