"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type State = "default" | "link" | "label";

const INTERACTIVE = 'a[href], button, [role="button"], summary, label[for]';

const QUERIES = ["(pointer: fine)", "(prefers-reduced-motion: reduce)"];

function subscribe(onChange: () => void) {
  const lists = QUERIES.map((q) => window.matchMedia(q));
  lists.forEach((l) => l.addEventListener("change", onChange));
  return () => lists.forEach((l) => l.removeEventListener("change", onChange));
}

/** on for a mouse or trackpad, off for touch and for reduced motion */
function getEnabled() {
  return window.matchMedia(QUERIES[0]).matches && !window.matchMedia(QUERIES[1]).matches;
}

/**
 * A ring that trails the native cursor. It grows over anything clickable and shows a
 * short label over elements that set data-cursor-label (the project screenshots).
 * Mouse and trackpad only; hidden for reduced motion. The native cursor is never hidden.
 */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useSyncExternalStore(subscribe, getEnabled, () => false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;

    let x = -100;
    let y = -100;
    let tx = -100;
    let ty = -100;
    let frame = 0;

    // eased follow: closes 22% of the gap each frame, so it settles without overshoot
    const tick = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      const settled = Math.abs(tx - x) + Math.abs(ty - y) < 0.1;
      if (settled) {
        x = tx;
        y = ty;
      }
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (el.dataset.hidden === "true") {
        // first move after entering: start at the pointer instead of flying in
        x = tx;
        y = ty;
        el.dataset.hidden = "false";
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as Element;
      const labelled = target.closest<HTMLElement>("[data-cursor-label]");
      let state: State = "default";
      if (labelled) {
        state = "label";
        setLabel(labelled.dataset.cursorLabel ?? "");
      } else if (target.closest(INTERACTIVE)) {
        state = "link";
      }
      el.dataset.state = state;
    };

    const onDown = () => (el.dataset.pressed = "true");
    const onUp = () => (el.dataset.pressed = "false");
    const onLeave = () => (el.dataset.hidden = "true");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={ref} aria-hidden="true" className="cursor" data-state="default" data-hidden="true">
      <div className="cursor-ring">
        <span className="cursor-label">{label}</span>
      </div>
    </div>
  );
}
