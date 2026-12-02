"use client";

import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { profile } from "@/lib/content";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
];

const contact = { href: "#contact", label: "Contact" };
const sections = [...links, contact];

export default function Nav() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // highlight the section closest to the top of the viewport
  useEffect(() => {
    const targets = sections
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    targets.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // the bar is clear over the hero and turns to glass once content scrolls under it
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`border-b transition-[background-color,border-color] duration-300 ${
          solid ? "glass border-rule" : "border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-13 max-w-[1100px] items-center justify-between gap-6 px-4 sm:px-6"
        >
          <a
            href="#top"
            className="inline-flex min-h-11 items-center font-display text-[17px] font-bold tracking-[-0.03em] text-primary"
          >
            {profile.name}
          </a>

          <div className="flex items-center gap-1">
            <ul className="hidden items-center sm:flex">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={active === link.href ? "true" : undefined}
                    className={`inline-flex min-h-11 items-center px-3.5 text-[14px] transition-colors duration-200 hover:text-primary ${
                      active === link.href ? "text-primary underline decoration-accent decoration-2 underline-offset-[6px]" : "text-primary"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="ml-2">
                {/* small pill to fit the bar; the link around it keeps a 44px tap area */}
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
