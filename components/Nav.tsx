"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import BaliClock from "./BaliClock";
import { profile } from "@/lib/content";
import { subscribeScroll } from "@/lib/scroll";

const links = [
  { href: "#work", label: "Work", index: "01" },
  { href: "#about", label: "About", index: "02" },
  { href: "#experience", label: "Experience", index: "03" },
];

const contact = { href: "#contact", label: "Contact" };
const sections = [...links, contact];

export default function Nav() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  // highlight the section closest to the top of the viewport
  useEffect(() => {
    const targets = sections
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null);

    // an entry only reports sections whose state changed, so keep every section's state:
    // when About leaves the band, a tall Work section already inside it has no entry of its own
    const inside = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? inside.add(e.target) : inside.delete(e.target)));
        const current = targets
          .filter((t) => inside.has(t))
          .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0];
        if (current) setActive(`#${current.id}`);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    targets.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /*
   * One scroll handler, on the shared same-frame signal:
   * - glass once content is under the bar
   * - page progress rule along the bottom edge
   * - hide while reading downward, show on any upward scroll
   */
  useEffect(() => {
    let lastY = window.scrollY;
    let holdUntil = 0; // keep the bar visible briefly after a nav click
    let pointerNearTop = false;

    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max).toFixed(4) : 0})`;
      }
      setScrolled(y > 8);

      const header = headerRef.current;
      const focusInside = header?.contains(document.activeElement) ?? false;
      const delta = y - lastY;
      if (y < 120 || focusInside || pointerNearTop || performance.now() < holdUntil) {
        setHidden(false);
      } else if (delta > 6) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }
      lastY = y;
    };

    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest('header a[href^="#"]')) holdUntil = performance.now() + 1600;
    };
    const onMove = (e: PointerEvent) => {
      const near = e.clientY < 72;
      if (near !== pointerNearTop) {
        pointerNearTop = near;
        if (near) setHidden(false);
      }
    };
    const onFocus = () => setHidden(false);

    onScroll();
    const unsubscribe = subscribeScroll(onScroll);
    document.addEventListener("click", onClick, true);
    window.addEventListener("pointermove", onMove, { passive: true });
    headerRef.current?.addEventListener("focusin", onFocus);
    const header = headerRef.current;
    return () => {
      unsubscribe();
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("pointermove", onMove);
      header?.removeEventListener("focusin", onFocus);
    };
  }, []);

  // sliding marker: moves under the active link instead of jumping
  useLayoutEffect(() => {
    const list = listRef.current;
    const marker = markerRef.current;
    if (!list || !marker) return;

    const place = () => {
      const link = list.querySelector<HTMLElement>(`a[href="${active}"] [data-label]`);
      if (!link) {
        marker.style.opacity = "0";
        return;
      }
      const listBox = list.getBoundingClientRect();
      const box = link.getBoundingClientRect();
      marker.style.opacity = "1";
      marker.style.width = `${box.width}px`;
      marker.style.transform = `translate3d(${box.left - listBox.left}px, 0, 0)`;
    };

    place();
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  // mobile menu: Escape and a tap on the dimmed page both close it
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!panelRef.current?.contains(target) && !toggleRef.current?.contains(target)) setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      ref={headerRef}
      data-hidden={hidden && !open ? "true" : undefined}
      className="nav-bar fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`relative border-b transition-[background-color,border-color] duration-300 ${
          solid ? "glass border-rule" : "border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-13 max-w-[1100px] items-center justify-between gap-6 px-4 sm:px-6 lg:grid lg:grid-cols-12 lg:gap-8"
        >
          {/* columns 1-3: who */}
          <a
            href="#top"
            className="inline-flex min-h-11 items-center text-primary lg:col-span-3"
          >
            {/* centered in the 44px box, baseline-aligned inside it */}
            <span className="flex items-baseline gap-2 whitespace-nowrap">
              <span className="font-display text-[17px] font-bold tracking-[-0.03em]">{profile.name}</span>
              <span className="hidden text-[13px] text-secondary xl:inline">DevOps &amp; Fullstack</span>
            </span>
          </a>

          {/* columns 4-6: where and when, live */}
          <p className="hidden items-center gap-2 text-[13px] text-secondary lg:col-span-3 lg:flex">
            <span aria-hidden="true" className="size-1.5 bg-accent" />
            {/* one line at every width: the remote note joins once the column is wide enough */}
            <span className="whitespace-nowrap">
              Bali <BaliClock /> WITA<span className="hidden xl:inline"> · Open to remote work</span>
            </span>
          </p>

          {/* columns 7-12: where to go */}
          <div className="flex items-center justify-end gap-1 lg:col-span-6">
            <ul ref={listRef} className="relative hidden items-center sm:flex">
              {links.map((link) => {
                const current = active === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={current ? "true" : undefined}
                      className={`group inline-flex min-h-11 items-center px-3 text-[14px] transition-colors duration-200 ${
                        current ? "text-primary" : "text-secondary hover:text-primary"
                      }`}
                    >
                      <span className="flex items-baseline gap-1.5">
                        <span aria-hidden="true" className="font-mono text-[12px] text-secondary tabular-nums">
                          {link.index}
                        </span>
                        <span data-label>{link.label}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
              {/* the red marker that slides between links */}
              <span
                ref={markerRef}
                aria-hidden="true"
                className="nav-marker pointer-events-none absolute bottom-2 left-0 h-[2px] bg-accent"
              />
              <li className="ml-3">
                {/* small block to fit the bar; the link around it keeps a 44px tap area */}
                <a
                  href={contact.href}
                  aria-current={active === contact.href ? "true" : undefined}
                  className="pressable group inline-flex min-h-11 items-center"
                >
                  <span className="bg-ink px-4 py-1.5 text-[13px] font-medium text-on-ink transition-colors duration-300 group-hover:bg-accent group-hover:text-on-accent">
                    {contact.label}
                  </span>
                </a>
              </li>
            </ul>

            <ThemeToggle />

            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              className="pressable grid size-11 place-items-center rounded-pill text-primary hover:bg-surface sm:hidden"
            >
              <MenuIcon open={open} />
            </button>
          </div>
        </nav>

        {/* how far down the page you are */}
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 -bottom-px h-[2px] transition-opacity duration-300 ${solid ? "opacity-100" : "opacity-0"}`}
        >
          <span
            ref={progressRef}
            data-nav-progress
            className="block h-full origin-left bg-accent"
            style={{ transform: "scaleX(0)" }}
          />
        </span>
      </div>

      {/* dims the page so the open menu is the only thing in focus */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 top-13 -z-10 bg-black/30 transition-opacity duration-300 sm:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        ref={panelRef}
        id="mobile-menu"
        hidden={!open}
        className="border-b border-line/70 bg-bg px-4 pt-2 pb-6 sm:hidden"
      >
        <ul>
          {sections.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={active === link.href ? "true" : undefined}
                className={`flex min-h-14 items-center text-[28px] font-semibold tracking-[-0.03em] ${
                  active === link.href ? "text-primary underline decoration-accent decoration-2 underline-offset-8" : "text-primary"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

/** Two lines that cross into an X: the same shape opens and closes the menu. */
function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d={open ? "M4 4l10 10" : "M2.5 6.5h13"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        className="transition-all duration-200"
      />
      <path
        d={open ? "M4 14L14 4" : "M2.5 11.5h13"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        className="transition-all duration-200"
      />
    </svg>
  );
}
