import type { ReactNode } from "react";

/** #0071E3 pill. The one loud element on the page — use it sparingly. */
export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-2 rounded-pill bg-accent px-7 py-3.5 text-[15px] font-medium text-white transition-[background-color,transform] duration-300 hover:-translate-y-px hover:bg-accent-hover"
    >
      {children}
      <Arrow />
    </a>
  );
}

export function SecondaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-pill border border-line px-7 py-3.5 text-[15px] font-medium text-primary transition-[border-color,transform,color] duration-300 hover:-translate-y-px hover:border-accent hover:text-accent"
    >
      {children}
    </a>
  );
}

export function ArrowLink({
  href,
  children,
  external,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : null)}
      className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-accent transition-opacity duration-300 hover:opacity-70"
    >
      {children}
      <Arrow />
    </a>
  );
}

function Arrow() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="transition-transform duration-300 group-hover:translate-x-0.5"
    >
      <path
        d="M3 8h9.5M9 4.5 12.5 8 9 11.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TechPill({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-pill bg-surface px-3.5 py-1.5 text-[13px] text-secondary">
      {children}
    </span>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="type-eyebrow">{children}</p>;
}
