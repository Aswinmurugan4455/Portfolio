import React from "react";
import {
  SiReact,
  SiDjango,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiGit,
  SiGithub,
  SiPython,
} from "react-icons/si";
import { Cpu, Zap, Gauge, Workflow, Wrench, Settings2, Bot, Sparkles, MessageSquare } from "lucide-react";
import Reveal from "../components/Reveal/Reveal";
import "./Skills.css";

const MARQUEE_ICONS = [
  SiReact, SiDjango, SiJavascript, SiHtml5, SiCss, SiGit, SiGithub, SiPython,
  Cpu, Zap, Gauge, Workflow, Wrench, Settings2, Bot, Sparkles,
];

const CATEGORIES = [
  {
    title: "Robotics Software",
    items: [
      { icon: Bot, label: "ROS 2 Humble" },
      { icon: Workflow, label: "Topics / Services / Actions" },
      { icon: Cpu, label: "URDF / Xacro" },
      { icon: Settings2, label: "TF2 / RViz2" },
      { icon: Gauge, label: "Gazebo Simulation" },
      { icon: Bot, label: "ABB RobotStudio" },
      { icon: Wrench, label: "LiDAR / Camera Integration" },
    ],
  },
  {
    title: "Programming & Web Development",
    items: [
      { icon: SiReact, label: "React", color: "#61DAFB", url: "https://react.dev" },
      { icon: SiDjango, label: "Django", color: "#44B78B", url: "https://www.djangoproject.com" },
      { icon: SiJavascript, label: "JavaScript", color: "#F7DF1E", url: "https://developer.mozilla.org/docs/Web/JavaScript" },
      { icon: SiHtml5, label: "HTML5", color: "#E34F26", url: "https://developer.mozilla.org/docs/Web/HTML" },
      { icon: SiCss, label: "CSS3", color: "#1572B6", url: "https://developer.mozilla.org/docs/Web/CSS" },
      { icon: SiPython, label: "Python", color: "#3776AB", url: "https://www.python.org" },
      { icon: Cpu, label: "C / Embedded C (developing)" },
      { icon: Cpu, label: "C++ (developing)" },
      { icon: Settings2, label: "C# / .NET (developing)" },
    ],
  },
  {
    title: "Tools & Version Control",
    items: [
      { icon: SiGit, label: "Git", color: "#F05032", url: "https://git-scm.com" },
      { icon: SiGithub, label: "GitHub", color: "#ffffff", url: "https://github.com" },
    ],
  },
  {
    title: "Industrial Automation",
    items: [
      { icon: Cpu, label: "Delta PLC" },
      { icon: Settings2, label: "ISPSoft / WPLSoft / DOPSoft" },
      { icon: Settings2, label: "Mitsubishi GX Works / GT Designer" },
      { icon: Settings2, label: "Allen-Bradley Studio 5000 / FactoryTalk" },
      { icon: Settings2, label: "Omron CX-Programmer / Sysmac Studio" },
      { icon: Zap, label: "ASDA-E3 Servo" },
      { icon: Gauge, label: "HMI Programming" },
      { icon: Workflow, label: "Ladder Logic / Sequencing" },
      { icon: Gauge, label: "PLC Simulation / FAT" },
    ],
  },
  {
    title: "AI Agents",
    items: [
      { icon: Sparkles, label: "Claude", color: "#DA7756", url: "https://claude.ai" },
      { icon: MessageSquare, label: "ChatGPT", color: "#10A37F", url: "https://chatgpt.com" },
      { icon: Bot, label: "Gemini", color: "#8E75B2", url: "https://gemini.google.com" },
      { icon: Bot, label: "Copilot", color: "#8957E5", url: "https://github.com/features/copilot" },
    ],
  },
];

function SkillItem(props) {
  var Icon = props.icon;
  var label = props.label;
  var color = props.color;
  var url = props.url;
  var iconStyle = color ? { color: color } : undefined;

  var inner = (
    <React.Fragment>
      <span className="skills__item-icon" style={iconStyle}>
        <Icon size={22} />
      </span>
      <span className="skills__item-label">{label}</span>
    </React.Fragment>
  );

  if (url) {
    var linkProps = {
      href: url,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "skills__item skills__item-link",
    };
    return React.createElement("a", linkProps, inner);
  }

  return <div className="skills__item">{inner}</div>;
}

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="skills__marquee" aria-hidden="true">
        <div className="skills__marquee-track">
          {[...MARQUEE_ICONS, ...MARQUEE_ICONS].map((Icon, i) => (
            <span key={i} className="skills__marquee-chip">
              <Icon size={20} />
            </span>
          ))}
        </div>
      </div>

      <div className="container">
        <span className="section-eyebrow section-eyebrow--on-black">
          Skills &amp; Expertise
        </span>
        <h2 className="skills__heading">
          Building With
          <br />
          <span className="skills__heading-accent">Robotics &amp; Automation</span>
        </h2>
        <p className="skills__subtitle">
          A toolkit spanning robotics software, industrial control systems, and web development.
        </p>

        <div className="skills__grid">
          {CATEGORIES.map((cat, ci) => (
            <Reveal key={cat.title} delay={ci * 80}>
              <div className="skills__card">
                <h3 className="skills__card-title">{cat.title}</h3>
                <div className="skills__items">
                  {cat.items.map((item) => (
                    <SkillItem key={item.label} {...item} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}