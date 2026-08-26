import React from "react";
import Magnetic from "../components/Magnetic/Magnetic";
import useParallax from "../components/Parallax/useParallax";
import "./Contact.css";

export default function Contact() {
  const blob1 = useParallax(0.1);

  return (
    <section id="contact" className="contact">
      <div ref={blob1} className="blob blob--soft" style={{
        width: 200, height: 200, background: "var(--blob-3)",
        top: "10%", right: "6%",
      }} />

      <div className="container contact__inner">
        <span className="section-eyebrow section-eyebrow--on-white">Contact</span>
        <h2>LET'S GET<br />IN TOUCH</h2>
        <p>
          Open to full-stack/software engineering internships and entry-level
          roles, plus freelance web work — reach out however's easiest.
        </p>

        <div className="contact__actions">
          <Magnetic>
            <a href="mailto:you@example.com" className="btn btn--gradient">
              Email Me →
            </a>
          </Magnetic>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="btn btn--outline-black"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="btn btn--outline-black"
          >
            GitHub
          </a>
        </div>
      </div>

      <footer className="footer">
        <div className="container footer__grid">
          <div className="footer__brand">
            <span className="footer__logo">ASWIN MURUGAN</span>
            <p>Aspiring full-stack/software engineer, backed by real industrial automation experience.</p>
          </div>

          <div className="footer__col">
            <h5>Quick Links</h5>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
          </div>

          <div className="footer__col">
            <h5>Connect</h5>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
            <a href="mailto:you@example.com">Email</a>
          </div>
        </div>

        <div className="container footer__bottom">
          <span>© {new Date().getFullYear()} Aswin Murugan. All rights reserved.</span>
        </div>
      </footer>
    </section>
  );
}
