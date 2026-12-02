import Reveal from "./Reveal";
import BaliClock from "./BaliClock";
import { glance } from "@/lib/content";

/** Three facts under the hero, separated by hairlines rather than cards. */
export default function Highlights() {
  const { currently, since, time } = glance;

  return (
    <section aria-label="At a glance" className="mx-auto max-w-[1100px] px-4 pt-16 pb-section sm:px-6 md:pt-20">
      <Reveal className="grid border-y border-rule md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="py-8 md:py-10 md:pr-10">
          <p className="text-[14px] text-tertiary">{currently.label}</p>
          <p className="mt-2 text-[21px] leading-snug font-semibold tracking-[-0.02em]">
            {currently.text}{" "}
            {currently.sites.map((site, i) => (
              <span key={site.label}>
                <a
                  href={site.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-link underline decoration-1 underline-offset-4 hover:decoration-2"
                >
                  {site.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                {i < currently.sites.length - 1 ? " and " : "."}
              </span>
            ))}
          </p>
        </div>

        <div className="border-t border-line py-8 md:border-t-0 md:border-l md:px-10 md:py-10">
          <p className="text-[14px] text-tertiary">{since.label}</p>
          <p className="mt-2 text-[21px] font-semibold tracking-[-0.02em]">{since.value}</p>
        </div>

        <div className="border-t border-line py-8 md:border-t-0 md:border-l md:pl-10 md:py-10">
          <p className="text-[14px] text-tertiary">{time.label}</p>
          <p className="mt-2 text-[21px] font-semibold tracking-[-0.02em]">
            <BaliClock /> <span className="text-[15px] font-normal text-secondary">{time.note}</span>
          </p>
        </div>
      </Reveal>
    </section>
  );
}
