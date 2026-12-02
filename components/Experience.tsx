import Reveal from "./Reveal";
import ScrollProgress from "./ScrollProgress";
import { education, experience, type Entry } from "@/lib/content";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[1100px] px-4 py-section sm:px-6 md:py-section-lg">
      <div className="grid gap-12 md:grid-cols-[1fr_1.6fr] md:gap-20">
        <div className="md:sticky md:top-32 md:self-start">
          <Reveal as="h2" className="reveal-clip type-section heading-red bars">
            Experience
          </Reveal>
          <p className="mt-4 text-[17px] text-secondary">
            {experience.length} roles since 2022,{" "}
            {experience.filter((e) => e.period.includes("Now")).length} of them current.
          </p>
        </div>

        <div>
          <Timeline entries={experience} level="h3" />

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
    // the rule on the left draws itself as the list scrolls past
    <ScrollProgress className="timeline relative">
      <span aria-hidden="true" className="timeline-line absolute top-0 bottom-0 left-0 w-px bg-rule" />
      <ol className="relative pl-8 sm:pl-10">
      {entries.map((entry) => {
        const current = entry.period.includes("Now");
        return (
          <li key={entry.org + entry.period} className="relative pb-12 last:pb-0">
            <span
              aria-hidden="true"
              className={`absolute top-2 -left-[calc(2rem+5px)] size-[9px] ring-4 ring-bg sm:-left-[calc(2.5rem+5px)] ${
                current ? "bg-accent" : "bg-rule"
              }`}
            />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="font-mono text-[13px] text-tertiary">{entry.period}</p>
              {current && (
                <span className="bg-accent/10 px-2.5 py-0.5 text-[12px] font-semibold text-primary">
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
    </ScrollProgress>
  );
}
