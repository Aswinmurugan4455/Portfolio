import React, { useEffect, useRef, useState } from "react";
import "./ProjectCarousel.css";

/**
 * ProjectCarousel
 * A large, centered card carousel — the focused card is big and
 * sharp, neighbors shrink and fade with a parallax depth feel.
 * Drag, swipe, or use the arrows to move between cards.
 *
 * Usage:
 *   <ProjectCarousel items={[{ label, description, tags }]} />
 */
export default function ProjectCarousel({ items = [] }) {
  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const dragging = useRef(false);
  const startX = useRef(0);

  const count = items.length;
  const go = (dir) => setIndex((i) => (i + dir + count) % count);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count]);

  const onDown = (e) => {
    dragging.current = true;
    startX.current = "touches" in e ? e.touches[0].clientX : e.clientX;
  };
  const onMove = (e) => {
    if (!dragging.current) return;
    const x = "touches" in e ? e.touches[0].clientX : e.clientX;
    setDragX(x - startX.current);
  };
  const onUp = () => {
    if (!dragging.current) return;
    dragging.current = false;
    if (dragX < -60) go(1);
    else if (dragX > 60) go(-1);
    setDragX(0);
  };

  return (
    <div className="p-carousel">
      <div
        className="p-carousel__stage"
        onMouseDown={onDown}
        onMouseMove={onMove}
        onMouseUp={onUp}
        onMouseLeave={onUp}
        onTouchStart={onDown}
        onTouchMove={onMove}
        onTouchEnd={onUp}
      >
        {items.map((item, i) => {
          let offset = i - index;
          // Deterministic nearest-offset: picks whichever wrap (raw, -count, +count)
          // has the smallest magnitude, so every card lands on a stable side —
          // no more flipping between +2/-2 for the same card on re-render.
          if (offset > count / 2) offset -= count;
          else if (offset < -count / 2) offset += count;
          else if (offset === count / 2) offset -= count;

          const isCenter = offset === 0;
          const dist = Math.min(Math.abs(offset), 2);
          const translate = offset * 46 + (isCenter ? dragX * 0.08 : 0);
          const scale = isCenter ? 1 : 0.82 - dist * 0.1;
          const opacity = isCenter ? 1 : Math.max(0.35, 1 - dist * 0.35);
          const z = 10 - dist;

          return (
            <div
              key={item.label}
              className={`p-carousel__card ${isCenter ? "is-center" : ""}`}
              style={{
                transform: `translateX(${translate}%) scale(${scale})`,
                opacity,
                zIndex: z,
              }}
              onClick={() => !isCenter && setIndex(i)}
            >
              <div className="p-carousel__card-top">
                <span className="p-carousel__num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="p-carousel__live">
                  <span className="p-carousel__dot" /> LIVE PROJECT
                </span>
              </div>
              <h3>{item.label}</h3>
              <p>{item.description}</p>
              <div className="p-carousel__tags">
                {item.tags.map((t) => (
                  <span key={t} className="p-carousel__tag">{t}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-carousel__controls">
        <button className="p-carousel__arrow" onClick={() => go(-1)} aria-label="Previous">
          ←
        </button>
        <div className="p-carousel__dots">
          {items.map((item, i) => (
            <button
              key={item.label}
              className={`p-carousel__pip ${i === index ? "is-active" : ""}`}
              onClick={() => setIndex(i)}
              aria-label={`Go to ${item.label}`}
            />
          ))}
        </div>
        <button className="p-carousel__arrow" onClick={() => go(1)} aria-label="Next">
          →
        </button>
      </div>
    </div>
  );
}
