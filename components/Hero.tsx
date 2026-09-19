import Reveal from "./Reveal";
import { PrimaryButton, SecondaryButton } from "./ui";
import { hero, profile } from "@/lib/content";

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex min-h-[92svh] max-w-[1100px] flex-col px-4 pt-36 pb-16 sm:px-6 md:min-h-svh md:pt-44"
    >
      <div className="flex flex-1 flex-col justify-center">
        {profile.available && (
          <Reveal as="p" className="text-[15px] text-tertiary">
            {hero.status}
          </Reveal>
        )}

        <Reveal as="h1" delay={100} className="type-hero mt-6 text-balance">
          {hero.headline[0]}
          <br />
          {hero.headline[1]}
        </Reveal>

        <Reveal as="p" delay={200} className="type-body mt-8 max-w-xl text-pretty">
          {hero.subline}
        </Reveal>

        <Reveal delay={300} className="mt-12 flex flex-wrap items-center gap-3">
          <PrimaryButton href="#work">View my work</PrimaryButton>
          <SecondaryButton href="#contact">Let&rsquo;s talk</SecondaryButton>
        </Reveal>
      </div>

      <Reveal
        delay={450}
        className="mt-20 grid gap-8 border-t border-line pt-8 sm:grid-cols-3 sm:gap-10"
      >
        {hero.meta.map((item) => (
          <div key={item.label}>
            <p className="type-eyebrow">{item.label}</p>
            <p className="mt-2.5 text-[15px] leading-relaxed text-secondary text-pretty">
              {item.value}
            </p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
