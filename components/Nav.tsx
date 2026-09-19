"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { profile } from "@/lib/content";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        // the section closest to the top of the viewport wins
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-4 sm:top-5">
      <nav
        aria-label="Primary"
        className="pointer-events-auto mx-auto flex h-14 max-w-[1100px] items-center justify-between gap-4 rounded-pill border border-line/60 pr-2 pl-5 backdrop-blur-[20px] sm:pl-6"
        style={{ background: "var(--nav-bg)", boxShadow: "var(--nav-shadow)" }}
      >
        <a
          href="#top"
          className="text-[15px] font-semibold tracking-[-0.02em] text-primary transition-opacity duration-300 hover:opacity-60"
        >
          {profile.shortName}
        </a>

        <ul className="hidden items-center gap-1 sm:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href ? "true" : undefined}
                className={`rounded-pill px-3 py-1.5 text-[13px] transition-colors duration-300 hover:text-primary ${
                  active === link.href ? "text-accent" : "text-secondary"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="rounded-pill bg-accent px-4 py-2 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-accent-hover sm:hidden"
          >
            Contact
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
