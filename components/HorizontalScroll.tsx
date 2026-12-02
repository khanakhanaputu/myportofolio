"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { subscribeScroll } from "@/lib/scroll";

/**
 * Pins its panel to the viewport and turns vertical scroll into sideways movement of
 * the track: the section is made exactly as tall as the distance the track has to
 * travel, so one pixel of scroll moves the cards one pixel.
 *
 * Starts in "native" mode (a swipeable strip), which is also what reduced-motion
 * users keep. Keyboard focus on an off-screen card scrolls the page to bring it in.
 */
export default function HorizontalScroll({ header, children }: { header: ReactNode; children: ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    outer.dataset.mode = "pin";
    let distance = 0;

    // synchronous: the track moves in the same frame as the sticky panel it sits in
    const update = () => {
      const top = outer.getBoundingClientRect().top;
      const p = distance > 0 ? Math.min(1, Math.max(0, -top / distance)) : 0;
      track.style.transform = `translate3d(${(-p * distance).toFixed(1)}px, 0, 0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
    };

    const measure = () => {
      distance = Math.max(0, track.scrollWidth - track.clientWidth);
      outer.style.height = `${distance + window.innerHeight}px`;
      update();
    };

    // a focused card that sits off to the side: scroll the page to where it is in view
    const onFocus = (e: FocusEvent) => {
      const card = (e.target as Element).closest<HTMLElement>("[data-hcard]");
      if (!card) return;
      const offset = Math.min(distance, Math.max(0, card.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft)));
      const outerTop = outer.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: outerTop + offset, behavior: "instant" });
    };

    const resize = new ResizeObserver(measure);
    resize.observe(track);
    window.addEventListener("resize", measure);
    const unsubscribe = subscribeScroll(update);
    track.addEventListener("focusin", onFocus);
    measure();

    return () => {
      resize.disconnect();
      window.removeEventListener("resize", measure);
      unsubscribe();
      track.removeEventListener("focusin", onFocus);
      outer.dataset.mode = "native";
      outer.style.height = "";
      track.style.transform = "";
    };
  }, []);

  return (
    <div ref={outerRef} className="hscroll relative" data-mode="native">
      <div className="hscroll-panel">
        {header}
        <div aria-hidden="true" className="hscroll-progress mx-auto mt-6 h-[2px] w-full max-w-[1100px] px-4 sm:px-6">
          <span ref={barRef} />
        </div>
        <div ref={trackRef} className="hscroll-track mt-8">
          {children}
        </div>
      </div>
    </div>
  );
}
