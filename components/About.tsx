import Image from "next/image";
import Reveal from "./Reveal";
import { Eyebrow } from "./ui";
import { about, profile } from "@/lib/content";

export default function About() {
  return (
    <section className="bg-surface transition-colors duration-500">
      <div
        id="about"
        className="mx-auto max-w-[1100px] px-4 py-section sm:px-6 md:py-section-lg"
      >
        <Reveal>
          <Eyebrow>About</Eyebrow>
        </Reveal>

        <div className="mt-16 grid gap-16 md:grid-cols-[1.4fr_1fr] md:items-start md:gap-20">
          <div>
            <Reveal as="h2" className="type-section text-balance">
              {about.headline[0]}
              <br className="hidden sm:block" />{" "}
              <span className="text-secondary">{about.headline[1]}</span>
            </Reveal>

            <div className="mt-10 max-w-xl space-y-6">
              {about.body.map((paragraph, i) => (
                <Reveal as="p" key={i} delay={100 + i * 80} className="type-body text-pretty">
                  {paragraph}
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={160}>
            <Image
              src="/potrait2.jpeg"
              alt={profile.name}
              width={640}
              height={640}
              sizes="(max-width: 768px) 100vw, 380px"
              className="w-full max-w-sm rounded-image object-cover md:ml-auto"
              style={{ aspectRatio: "4 / 5" }}
            />
            <p className="mt-5 text-[15px] text-primary md:text-right">{profile.fullName}</p>
            <p className="text-[15px] text-tertiary md:text-right">
              {profile.role} · {profile.location}
            </p>
          </Reveal>
        </div>

        <div className="mt-24 grid gap-x-10 gap-y-12 border-t border-line pt-14 sm:grid-cols-2 lg:grid-cols-4">
          {about.skills.map((group, i) => (
            <Reveal key={group.index} delay={i * 80}>
              <p className="font-mono text-[13px] text-tertiary">{group.index}</p>
              <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.02em]">{group.label}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-secondary">{group.items}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
