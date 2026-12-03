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

    // a lower lerp glides longer and spreads a wheel notch over more frames (smaller steps per frame)
    const lenis = new Lenis({ autoRaf: true, lerp: 0.075, wheelMultiplier: 0.9, smoothWheel: true });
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
      lenis.scrollTo(hash === "#top" ? 0 : target, { offset: -72, duration: 1.4, easing: easeOutQuint });
      history.pushState(null, "", hash);
      // keyboard and screen reader users land where the page went
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };

    document.addEventListener("click", onClick);
    const cancelWarm = warmImages();
    return () => {
      cancelWarm();
      document.removeEventListener("click", onClick);
      setLenisSource(false);
      lenis.destroy();
    };
  }, []);

  return null;
}

const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);

/**
 * Lazy images below the fold are otherwise fetched and decoded the moment they scroll in,
 * which drops frames mid-scroll on a first visit. Once the page is idle, fetch and decode
 * them ahead of time, one after another so the work never piles into a single frame.
 */
function warmImages() {
  let cancelled = false;
  const idle = (fn: () => void) =>
    typeof window.requestIdleCallback === "function"
      ? window.requestIdleCallback(fn, { timeout: 2000 })
      : setTimeout(fn, 300);

  const run = async () => {
    const images = Array.from(document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]'));
    for (const img of images) {
      if (cancelled) return;
      img.loading = "eager";
      await img.decode().catch(() => {});
      await new Promise<void>((resolve) => idle(resolve));
    }
  };

  const start = () => idle(() => void run());
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });

  return () => {
    cancelled = true;
    window.removeEventListener("load", start);
  };
}
