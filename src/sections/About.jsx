import React from "react";
import Lanyard from "../components/Lanyard/Lanyard";
import Magnetic from "../components/Magnetic/Magnetic";
import useParallax from "../components/Parallax/useParallax";
import aswinPhoto from "../assets/aswin.jpg";
import "./About.css";

export default function About() {
  const blob1 = useParallax(0.1);
  const blob2 = useParallax(-0.08);

  return (
    <section id="about" className="about">
      <div ref={blob1} className="blob blob--soft" style={{
        width: 180, height: 180, background: "var(--blob-4)",
        top: "6%", right: "8%",
      }} />
      <div ref={blob2} className="blob blob--soft" style={{
        width: 150, height: 150, background: "var(--blob-3)",
        bottom: "10%", left: "5%",
      }} />

      <div className="container about__inner">
        <div className="about__text">
          <span className="section-eyebrow section-eyebrow--on-black">About</span>
          <h2>ABOUT ME</h2>
          <p>
            I'm Aswin Murugan, a final-year BE Robotics and Automation
            Engineering student at Sri Ramakrishna Engineering College,
            Coimbatore, working toward full-stack and software engineering
            roles. I'm building out React on the frontend and Django on the
            backend, with the goal of shipping real, production-style web
            applications.
          </p>
          <p>
            What sets my background apart: real time on the factory floor.
            Delta PLC programming with ISPSoft and DIAScreen, ASDA-E3 servo
            drives, HMI programming, ladder logic, and programming
            multi-brand robots including Epson SCARA/6-axis, Rane, and
            Runma. That systems-level, debug-under-pressure mindset carries
            straight into how I approach software.
          </p>
          <Magnetic>
            <a href="#contact" className="btn btn--gradient">
              Contact Me →
            </a>
          </Magnetic>
        </div>

        <div className="about__lanyard">
          <Lanyard
            name="Aswin Murugan"
            role="Full-Stack / Software Engineer"
            photoUrl={aswinPhoto}
            strapColor="#b6ff5c"
            cardColor="#161616"
          />
          <p className="about__lanyard-hint">↑ drag it</p>
        </div>
      </div>
    </section>
  );
}
