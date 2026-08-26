import React, { useEffect, useState } from "react";
import "./BootLoader.css";

const LINES = [
  "INITIALIZING SYSTEM...",
  "LOADING PROFILE MODULE...",
  "CALIBRATING SERVO DRIVES...",
  "MOUNTING PROJECT DATA...",
  "ALL SYSTEMS READY",
];

/**
 * BootLoader
 * A terminal-style boot log plays alongside a rotating 3D ring,
 * once per browser session, then exits with a scale/blur transition.
 */
export default function BootLoader() {
  const [visible, setVisible] = useState(
    () => !sessionStorage.getItem("boot-seen")
  );
  const [shownLines, setShownLines] = useState([]);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;

    let i = 0;
    const interval = setInterval(() => {
      setShownLines((prev) => [...prev, LINES[i]]);
      i += 1;
      if (i >= LINES.length) {
        clearInterval(interval);
        setTimeout(() => setFading(true), 350);
        setTimeout(() => {
          setVisible(false);
          sessionStorage.setItem("boot-seen", "1");
        }, 950);
      }
    }, 260);

    return () => clearInterval(interval);
  }, [visible]);

  if (!visible) return null;

  return (
    <div className={`boot-loader ${fading ? "is-fading" : ""}`}>
      <div className="boot-loader__orb-wrap">
        <div className="boot-loader__orb boot-loader__orb--1" />
        <div className="boot-loader__orb boot-loader__orb--2" />
        <div className="boot-loader__orb-core" />
      </div>

      <div className="boot-loader__lines">
        {shownLines.map((line, i) => (
          <div key={i} className="boot-loader__line">
            <span className="boot-loader__check">✔</span> {line}
          </div>
        ))}
        <span className="boot-loader__cursor" />
      </div>
    </div>
  );
}
