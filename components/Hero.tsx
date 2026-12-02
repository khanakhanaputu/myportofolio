import Image from "next/image";
import Magnetic from "./Magnetic";
import Reveal from "./Reveal";
import { PrimaryButton } from "./ui";
import { hero, profile, projects } from "@/lib/content";

const meta = [
  profile.fullName,
  profile.role,
  `${profile.location}, WITA (UTC+8)`,
  "Available for remote work",
];

export default function Hero() {
  // a photograph, not a UI screenshot: the duotone and the crossing word need a dark, even image
  const shot = projects.find((p) => p.title === "TISS Valley") ?? projects[0];
  // two lines, as the reference sets its title: "I build the parts / you don't see."
  const lines = [hero.headline.slice(0, -1).join(" "), hero.headline[hero.headline.length - 1]];

  return (
    <section id="top" className="hero pt-24 pb-section sm:pt-28">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <h1 className="hero-title lg:col-span-9">
            {lines.map((line, i) => (
              <span key={line} className="line">
                <span style={{ ["--i" as string]: i }}>{line}</span>
              </span>
            ))}
          </h1>

          {/* small text block set on a field of red dots */}
          <div className="fade-in relative min-h-[150px] lg:col-span-3" style={{ ["--delay" as string]: "300ms" }}>
            <div aria-hidden="true" className="dots absolute inset-0 -right-4" />
            <ul className="relative ml-auto w-fit max-w-[230px] bg-bg py-2 pl-3 text-[13px] leading-snug lg:mt-10">
              {meta.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:items-end">
          {/* red block, a black-and-white photograph printed over it, and a word across the edge */}
          <Reveal className="relative h-[clamp(240px,34vw,440px)] lg:col-span-9">
            <div aria-hidden="true" className="block-in absolute inset-y-0 left-0 w-[55%] bg-accent" />
            <Image
              src={shot.image}
              alt={`${shot.title}, a site I built the frontend for`}
              sizes="(max-width: 1024px) 60vw, 520px"
              className="duo absolute inset-y-0 right-0 h-full w-[62%] object-cover object-right"
            />
            {/* both copies span the full box, so the white copy's clip lines up with the block's 55% edge */}
            <p aria-hidden="true" className="cross-word absolute inset-x-0 bottom-[6%] pl-[4%] text-accent">
              Portfolio
            </p>
            <p
              aria-hidden="true"
              className="cross-word absolute inset-x-0 bottom-[6%] pl-[4%] text-white"
              style={{ clipPath: "inset(0 45% 0 0)" }}
            >
              Portfolio
            </p>
          </Reveal>

          <div className="fade-in lg:col-span-3 lg:pb-2" style={{ ["--delay" as string]: "550ms" }}>
            <p className="text-[17px] leading-relaxed text-secondary">{hero.subline}</p>
            <div className="mt-6 flex flex-col items-start gap-2">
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
            <p className="mt-6 text-[12px] text-secondary">Photo: {shot.site}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
