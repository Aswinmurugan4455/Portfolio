import { useEffect, useRef } from "react";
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

    if (!ctx || !parent) return;

    let layout = null;

    const build = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      if (!width || !height) return;
      canvas.width = Math.ceil(width * dpr);
      canvas.height = Math.ceil(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fit the whole word inside the actual available width, including
      // letter bounding boxes, so no final letter gets clipped on mobile.
      const padding = Math.max(8, Math.min(24, width * 0.035));
      const available = Math.max(1, width - padding * 2);
      const setFont = (size) => {
        ctx.font = `700 ${size}px Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "alphabetic";
      };
      let size = Math.min(fontSize, height * 0.74);
      setFont(size);
      let metric = ctx.measureText(text);
      const measured = Math.max(metric.width,
        metric.actualBoundingBoxLeft + metric.actualBoundingBoxRight);
      size *= Math.min(1, available / Math.max(1, measured));
      setFont(size);
      metric = ctx.measureText(text);
      const ascent = metric.actualBoundingBoxAscent || size * 0.75;
      const descent = metric.actualBoundingBoxDescent || 0;
      const centerX = width / 2 +
        (metric.actualBoundingBoxLeft - metric.actualBoundingBoxRight) / 2;
      const baseline = (height + ascent - descent) / 2;
      layout = { width, height };

      // Sample the fitted text at a higher density for small viewports.
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#fff";
      ctx.fillText(text, centerX, baseline);
      const sampleGap = Math.min(gap, Math.max(2, Math.floor(size / 24)));
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const pts = [];
      for (let y = 0; y < height; y += sampleGap) {
        for (let x = 0; x < width; x += sampleGap) {
          const px = Math.min(canvas.width - 1, Math.floor(x * dpr));
          const py = Math.min(canvas.height - 1, Math.floor(y * dpr));
          const alpha = imageData[(py * canvas.width + px) * 4 + 3];
          if (alpha > 100) pts.push({ x, y, homeX: x, homeY: y, vx: 0, vy: 0 });
        }
      }
      particles.current = pts;
      ctx.clearRect(0, 0, width, height);
    };

    build();
    const resizeObserver = new ResizeObserver(build);
    resizeObserver.observe(parent);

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
    parent.addEventListener("mouseleave", onLeave);

    const animate = () => {
      if (!layout) {
        rafId.current = requestAnimationFrame(animate);
        return;
      }
      const { width, height } = layout;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = particleColor;
      // Draw only the particles: no transparent second word or ghost layer.
      ctx.globalAlpha = 1;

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
      resizeObserver.disconnect();
      parent.removeEventListener("mousemove", onMove);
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
