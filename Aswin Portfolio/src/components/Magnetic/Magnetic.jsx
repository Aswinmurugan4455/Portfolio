import React, { useRef } from "react";

/**
 * Magnetic
 * Wraps a button/link and gently pulls it toward the cursor while
 * hovering, snapping back on leave. A subtle "magnetic button"
 * micro-interaction — desktop feel only, harmless on touch (no-op).
 *
 * Usage:
 *   <Magnetic><a className="btn btn--gradient">Click</a></Magnetic>
 */
export default function Magnetic({ children, strength = 0.3 }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };

  const onLeave = () => {
    ref.current.style.transform = "translate(0, 0)";
  };

  return (
    <span
      ref={ref}
      className="magnetic"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </span>
  );
}
