import Reveal from "../components/Reveal/Reveal";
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
        <Reveal className="about__text">
          <span className="section-eyebrow section-eyebrow--on-black">About</span>
          <h2>ABOUT ME</h2>
          <p>
            I'm Aswin Murugan, a Robotics and Automation engineering graduate
            from Sri Ramakrishna Engineering College, Coimbatore. My focus is
            robotics software development, autonomous mobile robots,
            simulation and industrial automation.
          </p>
          <p>
            My background includes hands-on PLC and HMI programming across
            Delta, Mitsubishi, Allen-Bradley and Omron platforms, industrial
            robot programming, and AMR exposure. I build ROS 2 projects using
            Python, URDF/Xacro, TF2, RViz2 and Gazebo, while developing my
            embedded C and C# skills.
          </p>
          <Magnetic>
            <a href="#contact" className="btn btn--gradient">
              Contact Me →
            </a>
          </Magnetic>
        </Reveal>

        <Reveal className="about__lanyard">
          <Lanyard
            name="Aswin Murugan"
            role="Robotics & Automation Engineer"
            photoUrl={aswinPhoto}
            strapColor="#b6ff5c"
            cardColor="#161616"
          />
          <p className="about__lanyard-hint">↑ drag it</p>
        </Reveal>
      </div>
    </section>
  );
}
