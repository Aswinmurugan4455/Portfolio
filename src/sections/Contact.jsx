import Reveal from "../components/Reveal/Reveal";
import Magnetic from "../components/Magnetic/Magnetic";
import useParallax from "../components/Parallax/useParallax";
import "./Contact.css";

export default function Contact() {
  const blob1 = useParallax(0.1);
  const email = import.meta.env.VITE_CONTACT_EMAIL?.trim() || "aswinmurugan26@gmail.com";
  const linkedin = import.meta.env.VITE_LINKEDIN_URL;
  const github = "https://github.com/Aswinmurugan4455";

  return (
    <section id="contact" className="contact">
      <div ref={blob1} className="blob blob--soft" style={{
        width: 200, height: 200, background: "var(--blob-3)",
        top: "10%", right: "6%",
      }} />

      <Reveal className="container contact__inner">
        <span className="section-eyebrow section-eyebrow--on-white">Contact</span>
        <h2>LET'S GET<br />IN TOUCH</h2>
        <p>
          Open to entry-level robotics software, autonomous systems, robot simulation,
          embedded software and industrial automation development roles.
        </p>

        <div className="contact__actions">
          <Magnetic>
            <a href={`mailto:${email}`} className="btn btn--gradient">Email Me →</a>
          </Magnetic>
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noreferrer" className="btn btn--outline-black">
              LinkedIn
            </a>
          )}
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="btn btn--outline-black"
          >
            GitHub
          </a>
        </div>
      </Reveal>

      <footer className="footer">
        <div className="container footer__grid">
          <div className="footer__brand">
            <span className="footer__logo">ASWIN MURUGAN</span>
            <p>Robotics software and industrial automation, backed by hands-on engineering experience.</p>
          </div>

          <div className="footer__col">
            <h5>Quick Links</h5>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
          </div>

          <div className="footer__col">
            <h5>Connect</h5>
            {linkedin && <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            <a href={github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={`mailto:${email}`}>Email</a>
          </div>
        </div>

        <div className="container footer__bottom">
          <span>© {new Date().getFullYear()} Aswin Murugan. All rights reserved.</span>
        </div>
      </footer>
    </section>
  );
}
