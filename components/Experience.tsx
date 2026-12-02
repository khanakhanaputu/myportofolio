import Reveal from "./Reveal";
import { education, experience, type Entry } from "@/lib/content";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[1100px] px-4 py-section sm:px-6 md:py-section-lg">
      <div className="grid gap-12 md:grid-cols-[1fr_1.6fr] md:gap-20">
        <div className="md:sticky md:top-32 md:self-start">
          <h2 className="type-section">Experience</h2>
          <p className="mt-4 text-[17px] text-secondary">
            {experience.length} roles since 2022,{" "}
            {experience.filter((e) => e.period.includes("Now")).length} of them current.
          </p>
        </div>

        <div>
          <Reveal>
            <Timeline entries={experience} level="h3" />
          </Reveal>

          <h3 className="mt-20 text-[28px] font-semibold tracking-[-0.03em]">Education</h3>
          <div className="mt-8">
            <Timeline entries={education} level="h4" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Timeline({ entries, level: Heading }: { entries: Entry[]; level: "h3" | "h4" }) {
  return (
    <ol className="relative border-l border-line/80 pl-8 sm:pl-10">
      {entries.map((entry) => {
        const current = entry.period.includes("Now");
        return (
          <li key={entry.org + entry.period} className="relative pb-12 last:pb-0">
            <span
              aria-hidden="true"
              className={`absolute top-2 -left-[calc(2rem+5px)] size-[9px] rounded-full ring-4 ring-bg sm:-left-[calc(2.5rem+5px)] ${
                current ? "bg-accent" : "bg-line"
              }`}
            />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="font-mono text-[13px] text-tertiary">{entry.period}</p>
              {current && (
                <span className="rounded-pill bg-accent/10 px-2.5 py-0.5 text-[12px] font-semibold text-link">
                  Current
                </span>
              )}
            </div>
            <Heading className="mt-2 text-[24px] font-semibold tracking-[-0.025em] md:text-[28px]">
              {entry.org}
            </Heading>
            <p className="mt-1 text-[15px] text-primary">{entry.role}</p>
            <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-secondary text-pretty">
              {entry.description}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
