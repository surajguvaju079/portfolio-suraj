"use client";
import Image from "next/image";
import Link from "next/link";
import { ProjectGallery } from "@/components/ProjectGallery";
import { useState } from "react";
import { Code2, Github, Layers, Radio, Terminal } from "lucide-react";
import {
  disciplines,
  experiments,
  projects,
  profile,
  type Discipline,
  type Project,
} from "@/lib/portfolio";

export function ProjectVisual({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  if (project.screenshots?.length)
    return (
      <ProjectGallery
        name={project.name}
        screenshots={project.screenshots}
        theme={project.theme}
        interactive={priority}
        expanded={priority}
        priority={priority}
      />
    );
  if (project.secondaryImage)
    return (
      <div className={`project-media game-screens ${project.theme}`}>
        <Image
          src={project.image!}
          alt="Pocket Workshop town progression screen"
          width={432}
          height={900}
          priority={priority}
          sizes="220px"
        />
        <Image
          src={project.secondaryImage}
          alt="Pocket Workshop routing puzzle in progress"
          width={432}
          height={900}
          priority={priority}
          sizes="220px"
        />
        <span className="media-label">Gameplay captures</span>
      </div>
    );
  if (project.image)
    return (
      <div className={`project-media ${project.theme}`}>
        <Image
          src={project.image}
          alt={project.imageAlt ?? project.name}
          width={1440}
          height={1000}
          priority={priority}
          sizes="(max-width: 760px) 100vw, 640px"
          className={project.theme === "ghosttag" ? "portrait-image" : ""}
        />
        <span className="media-label">{project.category}</span>
      </div>
    );
  return (
    <div
      className={`project-media project-diagram ${project.theme}`}
      aria-label={`${project.name} engineering overview`}
    >
      {project.slug === "smart-bus" ? (
        <>
          <Radio size={34} strokeWidth={1.2} />
          <div className="diagram-flow">
            <span>GPS events</span>
            <i />
            <span>Redis stream</span>
            <i />
            <span>Location worker</span>
          </div>
          <p>Ingest. Persist. Broadcast.</p>
        </>
      ) : project.slug === "lenden-pos" ? (
        <>
          <Layers size={34} strokeWidth={1.2} />
          <div className="diagram-flow">
            <span>Local orders</span>
            <i />
            <span>Sync queue</span>
            <i />
            <span>Remote state</span>
          </div>
          <p>Keep taking orders. Even offline.</p>
        </>
      ) : (
        <>
          <Terminal size={34} strokeWidth={1.2} />
          <div className="diagram-flow">
            {project.stack.slice(0, 3).map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <p>{project.category}</p>
        </>
      )}
      <span className="media-label">Engineering overview</span>
    </div>
  );
}
export default function Projects() {
  const [active, setActive] = useState<Discipline>("All work");
  const [showAll, setShowAll] = useState(false);
  const filtered = projects.filter((p) =>
    active === "All work"
      ? showAll || p.featured
      : p.disciplines.includes(active)
  );
  return (
    <section
      className="work-section"
      id="projects"
      aria-labelledby="work-title"
    >
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow orange">Selected work</p>
            <h2 id="work-title">A few things I’ve built.</h2>
          </div>
          <p>
            Real products. Specific problems.
            <br /> A closer look at the work behind them.
          </p>
        </div>
        <div className="project-toolbar">
          <div
            className="project-filters"
            role="group"
            aria-label="Filter projects by discipline"
          >
            {disciplines.map((d) => (
              <button
                key={d}
                onClick={() => setActive(d)}
                aria-pressed={active === d}
                className={active === d ? "active" : ""}
              >
                {d}
              </button>
            ))}
          </div>
          <span className="result-count" aria-live="polite">
            {filtered.length} projects
          </span>
        </div>
        <div className="project-grid">
          {filtered.map((project) => (
            <article className="project-card" key={project.slug}>
              <Link
                href={`/work/${project.slug}`}
                className="project-image-link"
                aria-label={`Read about ${project.name}`}
              >
                <ProjectVisual project={project} />
              </Link>
              <div className="project-information">
                <div className="project-title-row">
                  <h3>
                    <Link href={`/work/${project.slug}`}>{project.name}</Link>
                  </h3>
                  <span className="project-type">
                    {project.disciplines.includes("Mobile")
                      ? "App + systems"
                      : project.disciplines[0]}
                  </span>
                </div>
                <p>{project.summary}</p>
                <ul className="tag-list" aria-label="Technologies">
                  {project.stack.slice(0, 4).map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="project-card-footer">
                  <span>{project.status}</span>
                  <Link href={`/work/${project.slug}`}>
                    View project<span className="sr-only"> {project.name}</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        {active === "All work" && (
          <div className="more-projects">
            <button
              className="button button-outline"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll
                ? "Show selected work"
                : `Explore all ${projects.length} projects`}
            </button>
            <a
              className="text-link"
              href={`${profile.github}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} /> Browse GitHub
            </a>
          </div>
        )}
        <details className="experiment-archive">
          <summary>
            <span>
              <Code2 size={19} /> More from the workshop
            </span>
            <span>
              Studies, smaller builds & experiments <b>+</b>
            </span>
          </summary>
          <div className="experiment-grid">
            {experiments.map(([name, description, repo]) => (
              <a
                key={repo}
                href={`${profile.github}/${repo}`}
                target="_blank"
                rel="noreferrer"
              >
                <h3>{name}</h3>
                <p>{description}</p>
                <span>View repository</span>
              </a>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
