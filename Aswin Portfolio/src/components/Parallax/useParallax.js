import { useEffect, useRef } from "react";

/**
 * useParallax
 * Attach the returned ref to an element; it translates vertically as
 * the page scrolls, at `speed` (negative = moves up while scrolling
 * down, i.e. drifts slower than the page — a classic background-blob
 * parallax). Disabled automatically for prefers-reduced-motion.
 */
export default function useParallax(speed = 0.15) {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;

    let ticking = false;

    const update = () => {
      const rect = el.parentElement.getBoundingClientRect();
      const offset = rect.top * speed;
      el.style.transform = `translateY(${offset}px)`;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);

  return ref;
}
