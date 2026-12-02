import Image from "next/image";
import Reveal from "./Reveal";
import { about, logos, profile, type SkillGroup } from "@/lib/content";

export default function About() {
  return (
    <section className="bg-surface transition-colors duration-500">
      <div id="about" className="mx-auto max-w-[1100px] px-4 py-section sm:px-6 md:py-section-lg">
        {/* Poster: the cut-out stands at the bottom centre, the headline sits top left,
            short notes sit around it, as in the owner's reference. */}
        <div className="poster relative overflow-hidden rounded-tile">
          <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[16/10]">
            <Image
              src="/khana.png"
              alt={profile.fullName}
              width={1086}
              height={1448}
              sizes="(max-width: 640px) 90vw, 520px"
              className="portrait absolute bottom-0 left-1/2 h-[68%] w-auto max-w-none -translate-x-1/2 sm:left-[66%] sm:h-[90%]"
            />

            <p className="poster-note absolute top-6 left-6 sm:top-8 sm:left-10">
              <span className="block font-display text-[15px] font-extrabold tracking-[-0.01em]">
                {profile.name}
              </span>
              {about.poster.label}
            </p>

            <h2 className="poster-title absolute top-20 left-6 z-10 max-w-[88%] sm:top-24 sm:left-10 sm:max-w-[44%]">
              {about.headline}
            </h2>

            {/* both right-hand notes sit top right, clear of the portrait */}
            <div className="poster-note absolute top-8 right-10 hidden max-w-[250px] space-y-3 text-right sm:block">
              <p>{about.poster.topRight}</p>
              <p>{about.poster.role}</p>
            </div>
            <p className="poster-note absolute bottom-10 left-10 hidden max-w-[170px] sm:block">
              {about.poster.bottomLeft}
            </p>

          </div>
        </div>

        {/* the notes hidden on phones are repeated here, so nothing is lost */}
        <p className="mt-8 text-[15px] text-secondary sm:hidden">
          {about.poster.role} {about.poster.topRight}
        </p>

        <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2 md:gap-12">
          {about.body.map((paragraph, i) => (
            <p key={i} className="type-body text-pretty">
              {paragraph}
            </p>
          ))}
        </div>

        <Reveal className="mt-20 md:mt-28">
          <h3 className="text-[28px] font-semibold tracking-[-0.03em]">What I work with</h3>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {about.skills
              .filter((g) => g.primary)
              .map((group) => (
                <div key={group.label} className="rounded-card bg-card p-7 sm:p-9">
                  <SkillList group={group} />
                </div>
              ))}
          </div>
          <div className="mt-10 grid gap-10 border-t border-line pt-10 md:grid-cols-2">
            {about.skills
              .filter((g) => !g.primary)
              .map((group) => (
                <div key={group.label}>
                  <SkillList group={group} />
                </div>
              ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SkillList({ group }: { group: SkillGroup }) {
  return (
    <>
      <h4 className={group.primary ? "text-[24px] font-semibold tracking-[-0.025em]" : "text-[19px] font-semibold tracking-[-0.02em]"}>
        {group.label}
      </h4>
      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
        {group.items.map((item) => (
          <li key={item} className="inline-flex items-center gap-2 text-[15px] text-secondary">
            {logos[item] && (
              <Image src={logos[item]} alt="" width={20} height={20} className="size-5 object-contain" />
            )}
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}
