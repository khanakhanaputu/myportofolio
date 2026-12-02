/**
 * One scroll signal for every scroll-linked effect on the page.
 *
 * Lenis moves the page inside its own animation frame. A native `scroll` event for
 * that move only reaches listeners on the next frame, so anything driven by it lags
 * one frame behind sticky elements and the page itself, which reads as jitter.
 * When Lenis is running, effects are updated from Lenis's own scroll callback, in the
 * same frame as the move. Without Lenis (touch, reduced motion) the native event is used.
 */

type Listener = () => void;

const listeners = new Set<Listener>();
let lenisActive = false;
let nativeBound = false;

function emit() {
  listeners.forEach((fn) => fn());
}

function bindNative() {
  if (nativeBound || typeof window === "undefined") return;
  nativeBound = true;
  window.addEventListener(
    "scroll",
    () => {
      if (!lenisActive) emit();
    },
    { passive: true },
  );
}

export function subscribeScroll(fn: Listener) {
  bindNative();
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/** called by <SmoothScroll>: Lenis takes over as the source of scroll updates */
export function setLenisSource(active: boolean) {
  lenisActive = active;
}

export const emitScroll = emit;
