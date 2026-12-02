import Reveal from "./Reveal";
import BrowserFrame from "./BrowserFrame";
import HorizontalScroll from "./HorizontalScroll";
import { ExternalLink } from "./ui";
import { projects, type Project } from "@/lib/content";

export default function Work() {
  return (
    <section id="work" className="pb-section md:pb-section-lg">
      <HorizontalScroll
        header={
          <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-3 px-4 sm:px-6 md:flex-row md:items-end md:justify-between">
            <Reveal as="h2" className="reveal-clip type-section heading-red">
              Selected work
            </Reveal>
            <p className="max-w-xs text-[15px] text-secondary md:text-right">
              {projects.length} live sites, from the frontend to the server they run on. Scroll to move through them.
            </p>
          </div>
        }
      >
        {projects.map((project) => (
          <ProjectCard key={project.index} project={project} inverted={project.role === "DevOps"} />
        ))}
      </HorizontalScroll>
    </section>
  );
}

/** One project per card. The DevOps project is set in reverse, ink on the page's ground. */
function ProjectCard({ project, inverted }: { project: Project; inverted: boolean }) {
  const muted = inverted ? "text-on-ink/75" : "text-secondary";

  return (
    <article
      data-hcard
      className={`hscroll-card grid gap-6 border border-rule p-5 sm:p-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-10 ${
        inverted ? "bg-ink text-on-ink" : "bg-bg"
      }`}
    >
      <div>
        <div className="flex items-end justify-between gap-4">
          <p
            aria-hidden="true"
            className={`numeral ${inverted ? "" : "text-accent"}`}
            style={{ fontSize: "clamp(3.5rem, 7vw, 6.5rem)" }}
          >
            {project.index}
          </p>
          <p className={`text-[13px] ${muted}`}>{project.role}</p>
        </div>
        <h3 className="type-project mt-6">
          <span className="sr-only">{project.index}. </span>
          {project.title}
        </h3>
        <p className={`mt-4 text-[15px] leading-relaxed text-pretty sm:text-[16px] ${muted}`}>{project.summary}</p>
        <p className={`mt-4 text-[13px] ${muted}`}>{project.stack.join(" · ")}</p>
        <ExternalLink href={project.href} dark={inverted} className="mt-3 text-[16px]">
          Visit {project.site}
        </ExternalLink>
      </div>

      <a
        href={project.href}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={`Open ${project.site} in a new tab`}
        data-cursor-label="Open"
        className="block"
      >
        <BrowserFrame
          src={project.image}
          alt={`${project.title}: ${project.site}`}
          site={project.site}
          sizes="(max-width: 1024px) 86vw, 560px"
          className="transition-transform duration-700 ease-out hover:-translate-y-1.5"
        />
      </a>
    </article>
  );
}
