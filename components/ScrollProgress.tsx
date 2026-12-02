"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /**
   * "element": 0 when the element's top enters the viewport, 1 when its bottom leaves.
   * "page": 0 at the top of the page, 1 after `distance` × viewport height of scroll.
   */
  mode?: "element" | "page";
  distance?: number;
};

/**
 * Writes scroll progress to a `--p` CSS variable on its own element, once per
 * frame, without re-rendering React. CSS turns --p into transforms, so the
 * motion is tied 1:1 to the scroll position and is always interruptible.
 */
export default function ScrollProgress({
  children,
  className = "",
  style,
  mode = "element",
  distance = 0.9,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let inView = mode === "page";

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      let p: number;
      if (mode === "page") {
        p = window.scrollY / (vh * distance);
      } else {
        const r = el.getBoundingClientRect();
        p = (vh - r.top) / (vh + r.height);
      }
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
    };

    const onScroll = () => {
      if (inView && !frame) frame = requestAnimationFrame(update);
    };

    const observer =
      mode === "element"
        ? new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            if (inView) onScroll();
          })
        : null;
    observer?.observe(el);

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [mode, distance]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
