import React, { useEffect, useRef, useState } from "react";
import "./Lanyard.css";

/**
 * Lanyard
 * A badge on a strap that hangs, swings like a pendulum, and can be
 * grabbed and flicked with the mouse — pure CSS/JS pendulum physics,
 * no 3D engine required.
 *
 * Usage:
 *   <Lanyard
 *     name="Aswin"
 *     role="Robotics & Automation Engineer"
 *     photoUrl="/me.jpg"
 *     strapColor="#1e3a8a"
 *   />
 *
 * Props:
 *   name        string - line 1 on the badge
 *   role        string - line 2 on the badge
 *   photoUrl    string - optional image src for the badge photo
 *   strapColor  string - CSS color of the lanyard strap (default "#1e3a8a")
 *   cardColor   string - CSS color of the badge card (default "#0f172a")
 */
export default function Lanyard({
  name = "Your Name",
  role = "Your Role",
  photoUrl,
  strapColor = "#1e3a8a",
  cardColor = "#0f172a",
}) {
  const wrapRef = useRef(null);
  const angle = useRef(8); // degrees, resting tilt
  const angVel = useRef(0);
  const dragging = useRef(false);
  const lastPointerAngle = useRef(0);
  const lastTime = useRef(0);
  const rafId = useRef(null);
  const [, forceRender] = useState(0);

  useEffect(() => {
    const wrap = wrapRef.current;
    const pivot = { x: 0, y: 0 };

    const updatePivot = () => {
      const rect = wrap.getBoundingClientRect();
      pivot.x = rect.left + rect.width / 2;
      pivot.y = rect.top; // strap anchors at top of container
    };
    updatePivot();
    window.addEventListener("resize", updatePivot);

    const angleToPointer = (clientX, clientY) => {
      const dx = clientX - pivot.x;
      const dy = clientY - pivot.y;
      return (Math.atan2(dx, dy) * 180) / Math.PI; // 0 = straight down
    };

    const onPointerDown = (e) => {
      dragging.current = true;
      const p = "touches" in e ? e.touches[0] : e;
      lastPointerAngle.current = angleToPointer(p.clientX, p.clientY);
      lastTime.current = performance.now();
      angVel.current = 0;
    };
    const onPointerMove = (e) => {
      if (!dragging.current) return;
      const p = "touches" in e ? e.touches[0] : e;
      const now = performance.now();
      const dt = Math.max(1, now - lastTime.current);
      const newAngle = angleToPointer(p.clientX, p.clientY);
      const clamped = Math.max(-75, Math.min(75, newAngle));
      angVel.current = ((clamped - angle.current) / dt) * 16; // approx per-frame velocity
      angle.current = clamped;
      lastTime.current = now;
    };
    const onPointerUp = () => {
      dragging.current = false;
    };

    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("mousemove", onPointerMove);
    window.addEventListener("mouseup", onPointerUp);
    window.addEventListener("touchstart", onPointerDown, { passive: true });
    window.addEventListener("touchmove", onPointerMove, { passive: true });
    window.addEventListener("touchend", onPointerUp);

    const gravity = 0.6; // pull back to rest angle
    const damping = 0.965;
    const restAngle = 0;

    const tick = () => {
      if (!dragging.current) {
        const torque = -(angle.current - restAngle) * (gravity / 10);
        angVel.current += torque;
        angVel.current *= damping;
        angle.current += angVel.current;
      }
      if (wrap) {
        wrap.style.setProperty("--angle", `${angle.current.toFixed(2)}deg`);
        wrap.style.setProperty(
          "--grab",
          dragging.current ? "grabbing" : "grab"
        );
      }
      rafId.current = requestAnimationFrame(tick);
    };
    rafId.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", updatePivot);
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("mouseup", onPointerUp);
      window.removeEventListener("touchstart", onPointerDown);
      window.removeEventListener("touchmove", onPointerMove);
      window.removeEventListener("touchend", onPointerUp);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <div className="lanyard" ref={wrapRef}>
      <div className="lanyard__pivot">
        <div className="lanyard__strap" />
        <div className="lanyard__clip" />
        <div
          className="lanyard__card"
          style={{ backgroundColor: cardColor }}
        >
          <div className="lanyard__hole" />
          {photoUrl ? (
            <img className="lanyard__photo" src={photoUrl} alt={name} />
          ) : (
            <div className="lanyard__photo lanyard__photo--placeholder" />
          )}
          <div className="lanyard__name">{name}</div>
          <div className="lanyard__role">{role}</div>
          <div
            className="lanyard__stripe"
            style={{ backgroundColor: strapColor }}
          />
        </div>
      </div>
    </div>
  );
}
