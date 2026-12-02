import Reveal from "./Reveal";
import BrowserFrame from "./BrowserFrame";
import ScrollProgress from "./ScrollProgress";
import { ExternalLink } from "./ui";
import { projects, type Project } from "@/lib/content";

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-[1100px] px-4 pb-section sm:px-6 md:pb-section-lg">
      <div className="flex flex-col gap-4 border-b border-rule pb-6 md:flex-row md:items-end md:justify-between">
        <Reveal as="h2" className="reveal-clip type-section heading-red bars">
          Selected work
        </Reveal>
        <p className="max-w-xs text-[15px] text-secondary md:text-right">
          {projects.length} live sites, from the frontend to the server they run on.
        </p>
      </div>

      <div>
        {projects.map((project, i) => (
          <ProjectRow key={project.index} project={project} inverted={i === 1} />
        ))}
      </div>
    </section>
  );
}

/** One project per ruled row. The DevOps project is set in reverse, ink on the page's ground. */
function ProjectRow({ project, inverted }: { project: Project; inverted: boolean }) {
  const muted = inverted ? "text-on-ink/75" : "text-secondary";

  return (
    <article
      className={`border-b border-rule ${inverted ? "bg-ink px-5 text-on-ink sm:px-10" : ""}`}
    >
      <Reveal className="grid gap-6 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <p aria-hidden="true" className={`numeral ${inverted ? "" : "text-accent"}`}>
            {project.index}
          </p>
          <p className={`mt-4 text-[13px] ${muted}`}>{project.role}</p>
        </div>

        <div className="lg:col-span-8">
          <h3 className="type-project">
            <span className="sr-only">{project.index}. </span>
            {project.title}
          </h3>
          <p className={`mt-5 max-w-xl text-[17px] leading-relaxed text-pretty ${muted}`}>
            {project.summary}
          </p>
          <p className={`mt-5 text-[14px] ${muted}`}>{project.stack.join(" · ")}</p>
          <ExternalLink href={project.href} dark={inverted} className="mt-4 text-[17px]">
            Visit {project.site}
          </ExternalLink>
        </div>
      </Reveal>

      {/* the window rises out of the row's bottom rule */}
      <ScrollProgress className="rise mt-10 h-[clamp(190px,40vw,440px)] overflow-hidden md:mt-14">
        <a
          href={project.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`Open ${project.site} in a new tab`}
          data-cursor-label="Open"
          className="block pt-10"
        >
          <BrowserFrame
            src={project.image}
            alt={`${project.title}: ${project.site}`}
            site={project.site}
            sizes="(max-width: 1100px) 92vw, 1050px"
            className="transition-transform duration-700 ease-out hover:-translate-y-2"
          />
        </a>
      </ScrollProgress>
    </article>
  );
}
