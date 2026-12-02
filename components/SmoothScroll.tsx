"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { emitScroll, setLenisSource } from "@/lib/scroll";

/**
 * Smooth wheel scrolling with Lenis. Touch scrolling stays native (Lenis leaves it alone
 * unless syncTouch is set), and nothing is smoothed for people who ask for reduced motion.
 * In-page links go through Lenis too, so a jump uses the same easing as the wheel.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ autoRaf: true, lerp: 0.1, smoothWheel: true });
    // scroll-linked effects update in the same frame Lenis moves the page
    setLenisSource(true);
    lenis.on("scroll", emitScroll);

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      const hash = link?.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;

      e.preventDefault();
      lenis.scrollTo(hash === "#top" ? 0 : target, { offset: -72, duration: 1.1 });
      history.pushState(null, "", hash);
      // keyboard and screen reader users land where the page went
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      setLenisSource(false);
      lenis.destroy();
    };
  }, []);

  return null;
}
