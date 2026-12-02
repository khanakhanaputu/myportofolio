import Image, { type StaticImageData } from "next/image";

/**
 * Safari-style window around a desktop screenshot (1800 x 805).
 * The address bar shows the real domain, so the frame says what the shot is.
 */
export default function BrowserFrame({
  src,
  alt,
  site,
  sizes,
  hero,
  className = "",
}: {
  src: StaticImageData;
  alt: string;
  site: string;
  sizes: string;
  /** the LCP image: load eagerly with high fetch priority */
  hero?: boolean;
  className?: string;
}) {
  return (
    <figure className={`browser ${className}`}>
      <div className="browser-bar">
        <span aria-hidden="true" className="browser-lights">
          <span />
          <span />
          <span />
        </span>
        <span className="browser-url">
          <svg width="9" height="11" viewBox="0 0 10 12" fill="none" aria-hidden="true">
            <rect x="1" y="5" width="8" height="6.5" rx="1.5" fill="currentColor" />
            <path d="M2.8 5V3.6a2.2 2.2 0 0 1 4.4 0V5" stroke="currentColor" strokeWidth="1.3" />
          </svg>
          {site}
        </span>
      </div>
      <Image
        src={src}
        alt={alt}
        sizes={sizes}
        {...(hero ? { loading: "eager", fetchPriority: "high" } : null)}
        className="block h-auto w-full"
      />
    </figure>
  );
}
