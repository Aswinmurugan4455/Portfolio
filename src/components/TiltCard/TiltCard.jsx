import React, { useRef } from "react";

/**
 * TiltCard
 * Wraps any card content and applies a subtle 3D tilt that follows
 * the cursor, plus a soft glare highlight. Resets on mouse leave.
 */
export default function TiltCard({ children, className = "", maxTilt = 8 }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const tiltX = (0.5 - py) * maxTilt * 2;
    const tiltY = (px - 0.5) * maxTilt * 2;
    el.style.transform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(4px)`;
    el.style.setProperty("--glare-x", `${px * 100}%`);
    el.style.setProperty("--glare-y", `${py * 100}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    el.style.transform = "perspective(700px) rotateX(0) rotateY(0) translateZ(0)";
  };

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="tilt-card__glare" />
      {children}
    </div>
  );
}
