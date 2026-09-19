import Image from "next/image";
import Reveal from "./Reveal";
import { ArrowLink, Eyebrow, TechPill } from "./ui";
import { projects, type Project } from "@/lib/content";

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-[1100px] px-4 py-section sm:px-6 md:py-section-lg">
      <Reveal>
        <Eyebrow>Work</Eyebrow>
      </Reveal>

      <div className="mt-20 space-y-32 md:space-y-40">
        {projects.map((project) => (
          <ProjectBlock key={project.index} project={project} />
        ))}
      </div>
    </section>
  );
}

function ProjectBlock({ project }: { project: Project }) {
  return (
    <article>
      <Reveal>
        <p className="font-mono text-[13px] text-tertiary">
          {project.index}
          <span className="mx-2 text-line">·</span>
          {project.role}
        </p>
        <h3 className="type-project mt-5">{project.title}</h3>
        <p className="type-body mt-5 max-w-xl text-pretty">{project.summary}</p>
        <ul className="mt-7 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech}>
              <TechPill>{tech}</TechPill>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={120} className="mt-12">
        <a
          href={project.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`Open ${project.site}`}
          className="group block overflow-hidden rounded-image bg-surface"
          style={{ boxShadow: "var(--image-shadow)" }}
        >
          <Image
            src={project.image}
            alt={`${project.title} — ${project.site}`}
            sizes="(max-width: 1100px) 100vw, 1100px"
            className="w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        </a>
      </Reveal>

      <Reveal delay={160} className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <ArrowLink href={project.href} external>
          Visit site
        </ArrowLink>
        <p className="font-mono text-[13px] text-tertiary">{project.site}</p>
      </Reveal>
    </article>
  );
}
