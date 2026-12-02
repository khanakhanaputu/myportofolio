import { PrimaryButton } from "./ui";
import { hero, profile } from "@/lib/content";

export default function Hero() {
  const last = hero.headline.length - 1;

  return (
    <section id="top" className="hero relative overflow-hidden pt-24 pb-20 transition-colors duration-500 sm:pt-28 lg:pb-28">
      {/* decorative watermark behind the headline */}
      <p
        aria-hidden="true"
        className="hero-ghost pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 whitespace-nowrap select-none sm:top-16"
      >
        PORTOFOLIO
      </p>

      <div className="relative mx-auto grid max-w-[1100px] gap-10 px-4 pt-16 sm:px-6 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pt-36">
        <h1 className="hero-title lg:col-span-8">
          {hero.headline.map((line, i) => (
            <span key={line} className={i === last ? "quiet" : undefined}>
              {line}
            </span>
          ))}
        </h1>

        {/* sits on the headline's baseline, in the column the photo used to take */}
        <div className="lg:col-span-4 lg:pb-3">
          <p className="max-w-[380px] text-[17px] leading-relaxed text-[var(--hero-sub)] lg:text-[18px]">
            {hero.subline}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
            <PrimaryButton href="#work">View my work</PrimaryButton>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center text-[15px] font-medium underline decoration-1 underline-offset-4 hover:decoration-2"
            >
              {profile.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
