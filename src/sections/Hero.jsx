import React from "react";
import TextPressure from "../components/TextPressure/TextPressure";
import Magnetic from "../components/Magnetic/Magnetic";
import useParallax from "../components/Parallax/useParallax";
import "./Hero.css";

export default function Hero() {
  const blob1 = useParallax(0.12);
  const blob2 = useParallax(-0.1);

  return (
    <section id="top" className="hero">
      <div ref={blob1} className="blob blob--soft" style={{
        width: 260, height: 260, background: "var(--blob-1)",
        top: "10%", left: "6%",
      }} />
      <div ref={blob2} className="blob blob--soft" style={{
        width: 220, height: 220, background: "var(--blob-2)",
        bottom: "8%", right: "8%",
      }} />

      <div className="container hero__inner">
        <span className="section-eyebrow section-eyebrow--on-black">
          Aspiring Full-Stack / Software Engineer
        </span>

        <h1 className="hero__hi">HI, I'M</h1>
        <TextPressure
          text="ASWIN"
          minWeight={700}
          maxWeight={900}
          maxScale={1.15}
          color="#f4f2ed"
        />
        <p className="hero__fullname">Aswin Murugan</p>

        <p className="hero__tagline">
          A final-year Robotics &amp; Automation Engineering student moving
          into full-stack development — building with React and Django,
          backed by real experience wiring and programming PLCs, servo
          drives, and robot controllers.
        </p>

        <div className="hero__actions">
          <Magnetic>
            <a href="#contact" className="btn btn--gradient">
              Contact Me →
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#projects" className="btn btn--outline-white">
              View Projects
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
