import Magnetic from "./Magnetic";
import ScrollProgress from "./ScrollProgress";
import { PrimaryButton } from "./ui";
import { hero, profile } from "@/lib/content";

const meta = [
  profile.fullName,
  "Backend & DevOps engineer",
  `${profile.location}, WITA (UTC+8)`,
  "Available for remote work",
];

export default function Hero() {
  const last = hero.headline.length - 1;

  return (
    <section id="top" className="hero relative overflow-hidden pt-24 sm:pt-28">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        <ul
          className="fade-in grid grid-cols-2 gap-x-6 gap-y-2 border-t border-rule pt-4 text-[13px] text-secondary md:grid-cols-4"
          style={{ ["--delay" as string]: "0ms" }}
        >
          {meta.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h1 className="hero-title mt-14 sm:mt-20">
          {hero.headline.map((line, i) => (
            <span key={line} className="line">
              <span className={i === last ? "quiet" : undefined} style={{ ["--i" as string]: i }}>
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div
          className="fade-in mt-12 grid gap-8 border-t border-rule pt-6 lg:grid-cols-12"
          style={{ ["--delay" as string]: "550ms" }}
        >
          <p className="max-w-[440px] text-[17px] leading-relaxed text-secondary lg:col-span-6 lg:text-[18px]">
            {hero.subline}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 lg:col-span-6 lg:justify-end">
            <Magnetic>
              <PrimaryButton href="#work">View my work</PrimaryButton>
            </Magnetic>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center text-[15px] font-medium underline decoration-1 underline-offset-4 hover:decoration-accent hover:decoration-2"
            >
              {profile.email}
            </a>
          </div>
        </div>
      </div>

      {/* giant red wordmark, cropped by the section edge, drifting left as the page scrolls */}
      <ScrollProgress mode="page" className="wordmark-track mt-16 sm:mt-24">
        <p aria-hidden="true" className="wordmark -mb-[1.6vw] pl-[1.5vw] select-none">
          PORTOFOLIO
        </p>
      </ScrollProgress>
    </section>
  );
}
