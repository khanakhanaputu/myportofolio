import Reveal from "./Reveal";
import { Eyebrow } from "./ui";
import { education, experience, type Entry } from "@/lib/content";

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-[1100px] px-4 py-section sm:px-6 md:py-section-lg"
    >
      <Reveal>
        <Eyebrow>Experience</Eyebrow>
      </Reveal>
      <EntryList entries={experience} />

      <Reveal className="mt-24">
        <Eyebrow>Education</Eyebrow>
      </Reveal>
      <EntryList entries={education} />
    </section>
  );
}

function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <div className="mt-12">
      {entries.map((entry, i) => (
        <Reveal
          key={entry.org + entry.period}
          delay={i * 60}
          className="grid gap-x-10 gap-y-4 border-t border-line py-10 md:grid-cols-[1fr_1.2fr] md:py-12"
        >
          <div className="flex items-baseline justify-between gap-6 md:block">
            <h3 className="text-[21px] font-semibold tracking-[-0.02em] md:text-[24px]">
              {entry.org}
            </h3>
            <p className="shrink-0 font-mono text-[13px] text-tertiary md:mt-2">{entry.period}</p>
          </div>

          <div>
            <p className="text-[15px] text-primary">{entry.role}</p>
            <p className="mt-3 max-w-lg text-[17px] leading-relaxed text-secondary text-pretty">
              {entry.description}
            </p>
          </div>
        </Reveal>
      ))}
      <div className="border-t border-line" />
    </div>
  );
}
