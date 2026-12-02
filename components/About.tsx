import Image from "next/image";
import Reveal from "./Reveal";
import { about, logos, profile, type SkillGroup } from "@/lib/content";

export default function About() {
  return (
    <section className="bg-surface transition-colors duration-500">
      <div id="about" className="mx-auto max-w-[1100px] px-4 py-section sm:px-6 md:py-section-lg">
        {/* Poster: headline top left, cut-out portrait standing at the bottom, short notes and
            a dot field around it, as in the owner's reference. On phones the notes stack in the
            left column beside the portrait and the section number anchors the corner. */}
        <div className="poster relative overflow-hidden rounded-tile">
          {/* phones: a fixed height (an aspect ratio plus a min-height would widen the box past the poster) */}
          <div className="relative h-[560px] sm:aspect-[4/3] sm:h-auto lg:aspect-[16/10]">
            <div
              aria-hidden="true"
              className="poster-dots absolute top-[40%] right-0 h-[42%] w-[58%] sm:top-[16%] sm:right-[3%] sm:h-[52%] sm:w-[38%]"
            />

            <Image
              src="/khana.png"
              alt={profile.fullName}
              width={1086}
              height={1448}
              sizes="(max-width: 640px) 70vw, 520px"
              className="portrait absolute -right-[8%] bottom-0 h-[min(300px,84vw)] w-auto max-w-none sm:right-auto sm:left-[66%] sm:h-[90%] sm:-translate-x-1/2"
            />

            <div className="poster-note absolute top-6 right-6 left-6 flex items-start justify-between border-b border-current/25 pb-3 sm:top-8 sm:right-auto sm:left-10 sm:block sm:border-0 sm:pb-0">
              <p>
                <span className="block font-display text-[15px] font-extrabold tracking-[-0.01em]">
                  {profile.name}
                </span>
                {about.poster.label}
              </p>
              <p className="text-right sm:hidden">{profile.location}</p>
            </div>

            <h2 className="poster-title absolute top-24 left-6 z-10 max-w-[88%] sm:top-24 sm:left-10 sm:max-w-[44%]">
              {about.headline}
            </h2>

            {/* phones: the three notes stacked in the left column, beside the portrait */}
            <ul className="poster-note absolute bottom-[128px] left-6 z-10 w-[40%] space-y-2.5 text-[12px] sm:hidden">
              <li>{about.poster.role}</li>
              <li>{about.poster.topRight}</li>
              <li>{about.poster.bottomLeft}</li>
            </ul>
            {/* the About section's number, as in the nav */}
            <p aria-hidden="true" className="poster-numeral absolute bottom-3 left-5 sm:hidden">
              02
            </p>

            {/* larger screens: notes top right and bottom left, clear of the portrait */}
            <div className="poster-note absolute top-8 right-10 hidden max-w-[250px] space-y-3 text-right sm:block">
              <p>{about.poster.topRight}</p>
              <p>{about.poster.role}</p>
            </div>
            <p className="poster-note absolute bottom-10 left-10 hidden max-w-[170px] sm:block">
              {about.poster.bottomLeft}
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2 md:gap-12">
          {about.body.map((paragraph, i) => (
            <p key={i} className="type-body text-pretty">
              {paragraph}
            </p>
          ))}
        </div>

        <Reveal className="mt-20 md:mt-28">
          <h3 className="type-section heading-red">What I work with</h3>
          {/* one ruled row per group: title and count on the left, a modular grid of cells on the right */}
          <div className="mt-10 border-b border-rule">
            {about.skills.map((group, g) => (
              <SkillRow key={group.label} group={group} groupIndex={g} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SkillRow({ group, groupIndex }: { group: SkillGroup; groupIndex: number }) {
  return (
    <div className="grid gap-5 border-t border-rule py-8 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-3">
        <h4 className="text-[24px] font-medium tracking-[-0.02em]">{group.label}</h4>
        <p className="mt-1 text-[13px] text-secondary">
          {group.items.length} {group.items.length === 1 ? "tool" : "tools"}
        </p>
      </div>

      {/* every item gets the same cell, logo or not, so the rhythm never breaks */}
      <ul className="skill-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 md:col-span-9">
        {group.items.map((item, i) => (
          <li key={item} className="skill-cell">
            <span aria-hidden="true" className="font-mono text-[11px] text-secondary tabular-nums">
              {String(groupIndex + 1)}.{String(i + 1).padStart(2, "0")}
            </span>
            {logos[item] && (
              <Image
                src={logos[item]}
                alt=""
                width={22}
                height={22}
                className="skill-logo absolute top-3 right-3 size-[22px] object-contain"
              />
            )}
            <span className="mt-auto text-[16px] leading-tight text-primary">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
