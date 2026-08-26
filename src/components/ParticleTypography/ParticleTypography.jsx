import React, { useEffect, useRef } from "react";
import "./ParticleTypography.css";

/**
 * ParticleTypography
 * Renders text as a cloud of particles that scatter away from the
 * cursor and spring back to form the word when left alone.
 *
 * Usage:
 *   <ParticleTypography text="ROBOTICS" />
 *
 * Props:
 *   text          string  - text to render (required)
 *   fontSize      number  - px, controls particle density (default 140)
 *   gap           number  - sampling gap in px, lower = denser (default 4)
 *   particleColor string  - CSS color for particles (default "#7dd3fc")
 *   repelRadius   number  - px radius of cursor repulsion (default 90)
 *   repelForce    number  - strength of repulsion (default 6)
 *   ease          number  - spring-back speed 0-1 (default 0.08)
 */
export default function ParticleTypography({
  text = "PORTFOLIO",
  fontSize = 140,
  gap = 4,
  particleColor = "#7dd3fc",
  repelRadius = 90,
  repelForce = 6,
  ease = 0.08,
}) {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const mouse = useRef({ x: -9999, y: -9999 });
  const rafId = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;

    const build = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Draw text offscreen to sample pixel positions
      ctx.clearRect(0, 0, width, height);
      ctx.font = `700 ${fontSize}px Arial, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#fff";
      ctx.fillText(text, width / 2, height / 2);

      const imageData = ctx.getImageData(0, 0, width, height).data;
      const pts = [];
      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const alpha = imageData[(y * width + x) * 4 + 3];
          if (alpha > 128) {
            pts.push({
              x: x + (Math.random() - 0.5) * 30,
              y: y + (Math.random() - 0.5) * 30,
              homeX: x,
              homeY: y,
              vx: 0,
              vy: 0,
            });
          }
        }
      }
      particles.current = pts;
      ctx.clearRect(0, 0, width, height);
    };

    build();
    window.addEventListener("resize", build);

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const point = "touches" in e ? e.touches[0] : e;
      mouse.current.x = point.clientX - rect.left;
      mouse.current.y = point.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.current.x = -9999;
      mouse.current.y = -9999;
    };

    parent.addEventListener("mousemove", onMove);
    parent.addEventListener("touchmove", onMove, { passive: true });
    parent.addEventListener("mouseleave", onLeave);

    const animate = () => {
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = particleColor;

      for (const p of particles.current) {
        const dx = p.x - mouse.current.x;
        const dy = p.y - mouse.current.y;
        const dist = Math.hypot(dx, dy);

        if (dist < repelRadius) {
          const force = (1 - dist / repelRadius) * repelForce;
          const angle = Math.atan2(dy, dx);
          p.vx += Math.cos(angle) * force;
          p.vy += Math.sin(angle) * force;
        }

        // spring back home
        p.vx += (p.homeX - p.x) * ease * 0.15;
        p.vy += (p.homeY - p.y) * ease * 0.15;

        // damping
        p.vx *= 0.85;
        p.vy *= 0.85;

        p.x += p.vx;
        p.y += p.vy;

        ctx.fillRect(p.x, p.y, 2, 2);
      }

      rafId.current = requestAnimationFrame(animate);
    };
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", build);
      parent.removeEventListener("mousemove", onMove);
      parent.removeEventListener("touchmove", onMove);
      parent.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId.current);
    };
  }, [text, fontSize, gap, particleColor, repelRadius, repelForce, ease]);

  return (
    <div className="particle-typography">
      <canvas ref={canvasRef} />
    </div>
  );
}
