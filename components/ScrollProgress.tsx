"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { subscribeScroll } from "@/lib/scroll";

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
 * Writes scroll progress to a `--p` CSS variable on its own element, without
 * re-rendering React. Updated synchronously from the shared scroll signal, so the
 * motion lands in the same frame as the scroll itself.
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

    let inView = mode === "page";

    const update = () => {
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
      if (inView) update();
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
    const unsubscribe = subscribeScroll(onScroll);
    window.addEventListener("resize", onScroll);
    return () => {
      observer?.disconnect();
      unsubscribe();
      window.removeEventListener("resize", onScroll);
    };
  }, [mode, distance]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
