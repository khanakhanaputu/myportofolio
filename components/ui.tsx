import type { ReactNode } from "react";

/** Solid ink block: the one filled button per view. It turns red on hover. */
export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="pressable inline-flex min-h-12 items-center bg-ink px-7 text-[15px] font-medium text-on-ink hover:bg-accent hover:text-on-accent"
    >
      {children}
    </a>
  );
}

/**
 * Text link that leaves the site. The arrow is there to say exactly that,
 * so it is only used on external links.
 */
export function ExternalLink({
  href,
  children,
  dark,
  className = "",
}: {
  href: string;
  children: ReactNode;
  /** on the inverted (ink) project row */
  dark?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={`pressable group inline-flex min-h-11 items-center gap-1.5 font-medium underline decoration-1 underline-offset-4 hover:decoration-accent hover:decoration-2 ${
        dark ? "text-on-ink" : "text-link"
      } ${className}`}
    >
      {children}
      <svg
        width="12"
        height="12"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      >
        <path
          d="M5 11 11 5M6 5h5v5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

