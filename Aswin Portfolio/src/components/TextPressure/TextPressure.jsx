import React, { useEffect, useRef, useCallback } from "react";
import "./TextPressure.css";

/**
 * TextPressure
 * Each character reacts to cursor proximity — the closer your mouse,
 * the heavier and larger the letter gets, like it's being "pressed".
 *
 * Usage:
 *   <TextPressure text="AswinRaj" />
 *
 * Props:
 *   text            string   - the text to render (required)
 *   className       string   - extra class on the wrapper
 *   minWeight       number   - font-weight at rest (default 100)
 *   maxWeight       number   - font-weight at cursor (default 900)
 *   minScale        number   - scale at rest (default 1)
 *   maxScale        number   - scale at cursor (default 1.4)
 *   radius          number   - px influence radius around cursor (default 220)
 *   color           string   - text color (default inherits)
 */
export default function TextPressure({
  text = "Type Something",
  className = "",
  minWeight = 100,
  maxWeight = 900,
  minScale = 1,
  maxScale = 1.4,
  radius = 220,
  color,
}) {
  const containerRef = useRef(null);
  const charRefs = useRef([]);
  const mouse = useRef({ x: -9999, y: -9999 });
  const rafId = useRef(null);

  const handleMove = useCallback((e) => {
    const point = "touches" in e ? e.touches[0] : e;
    mouse.current.x = point.clientX;
    mouse.current.y = point.clientY;
  }, []);

  const handleLeave = useCallback(() => {
    mouse.current.x = -9999;
    mouse.current.y = -9999;
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("touchmove", handleMove, { passive: true });
    window.addEventListener("mouseleave", handleLeave);

    const animate = () => {
      charRefs.current.forEach((el) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(mouse.current.x - cx, mouse.current.y - cy);
        const t = Math.max(0, 1 - dist / radius); // 1 = right at cursor, 0 = far
        const weight = Math.round(minWeight + (maxWeight - minWeight) * t);
        const scale = minScale + (maxScale - minScale) * t;
        el.style.fontVariationSettings = `"wght" ${weight}`;
        el.style.fontWeight = weight;
        el.style.transform = `scale(${scale.toFixed(3)})`;
      });
      rafId.current = requestAnimationFrame(animate);
    };
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("touchmove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
      cancelAnimationFrame(rafId.current);
    };
  }, [handleMove, handleLeave, radius, minWeight, maxWeight, minScale, maxScale]);

  charRefs.current = [];

  return (
    <div
      ref={containerRef}
      className={`text-pressure ${className}`}
      style={color ? { color } : undefined}
      aria-label={text}
    >
      {text.split("").map((char, i) => (
        <span
          key={i}
          ref={(el) => (charRefs.current[i] = el)}
          className="text-pressure__char"
          aria-hidden="true"
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </div>
  );
}
