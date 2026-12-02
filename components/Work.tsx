import Reveal from "./Reveal";
import BrowserFrame from "./BrowserFrame";
import ScrollProgress from "./ScrollProgress";
import { ExternalLink } from "./ui";
import { projects, type Project } from "@/lib/content";

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-[1180px] px-4 pb-section sm:px-6 md:pb-section-lg">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="type-section">Selected work</h2>
        <p className="max-w-xs text-[17px] text-secondary md:text-right">
          {projects.length} live sites, from the frontend to the server they run on.
        </p>
      </div>

      <div className="mt-12 space-y-5 md:mt-16 md:space-y-6">
        {projects.map((project, i) => (
          <ProjectTile key={project.index} project={project} dark={i === 1} />
        ))}
      </div>
    </section>
  );
}

function ProjectTile({ project, dark }: { project: Project; dark: boolean }) {
  const muted = dark ? "text-[#a3a8a3]" : "text-secondary";

  return (
    <Reveal
      as="article"
      className={`overflow-hidden rounded-tile ${dark ? "bg-[#0b0d0b] text-[#e9ece8]" : "bg-surface"}`}
    >
      <div className="grid gap-6 px-6 pt-10 sm:px-12 sm:pt-14 md:grid-cols-[1fr_1.1fr] md:gap-16 md:px-16 md:pt-16">
        <div>
          <div className="flex items-center gap-3">
            <span className={`font-mono text-[13px] ${dark ? "text-[#a3a8a3]" : "text-tertiary"}`}>
              {project.index}
            </span>
            <span
              className={`rounded-pill px-3 py-1 text-[12px] font-semibold ${
                dark ? "bg-white/10 text-[#e9ece8]" : "bg-card text-link"
              }`}
            >
              {project.role}
            </span>
          </div>
          <h3 className="type-project mt-5">{project.title}</h3>
        </div>

        <div className="md:pt-9">
          <p className={`text-[17px] leading-relaxed text-pretty ${muted}`}>{project.summary}</p>
          <p className={`mt-5 text-[14px] ${muted}`}>{project.stack.join(" · ")}</p>
          <ExternalLink href={project.href} dark={dark} className="mt-4 text-[17px]">
            Visit {project.site}
          </ExternalLink>
        </div>
      </div>

      {/* the window is cut by the tile's bottom edge, so it reads as rising out of it */}
      <ScrollProgress className="rise mt-10 h-[clamp(190px,42vw,470px)] overflow-hidden px-6 sm:px-12 md:mt-14 md:px-16">
        <a
          href={project.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`Open ${project.site} in a new tab`}
          className="block pt-10"
        >
          <BrowserFrame
            src={project.image}
            alt={`${project.title}: ${project.site}`}
            site={project.site}
            sizes="(max-width: 1180px) 92vw, 1050px"
            className="transition-transform duration-500 ease-out hover:-translate-y-1.5"
          />
        </a>
      </ScrollProgress>
    </Reveal>
  );
}
