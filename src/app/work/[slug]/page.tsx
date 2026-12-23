import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Github, Globe } from "lucide-react";
import { projects } from "@/lib/portfolio";
import { ProjectVisual } from "@/components/Projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project
    ? {
        title: project.name,
        description: project.summary,
        alternates: { canonical: `/work/${slug}` },
        openGraph: {
          title: `${project.name} | Suraj Guvaju`,
          description: project.summary,
          url: `/work/${slug}`,
        },
      }
    : {};
}
export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="case-study wrap">
      <Link className="breadcrumb" href="/#projects">
        All projects / <span>{project.name}</span>
      </Link>
      <header className="case-header">
        <p className="eyebrow orange">{project.category}</p>
        <h1>{project.name}</h1>
        <p className="case-lead">{project.summary}</p>
        <div className="case-meta">
          <div>
            <span>My role</span>
            <p>{project.role}</p>
          </div>
          <div>
            <span>Project status</span>
            <p>{project.status}</p>
          </div>
        </div>
        <div className="case-links">
          {project.source && (
            <a
              className="button button-outline"
              href={project.source}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} /> Source code
            </a>
          )}
          {project.link && (
            <a
              className="button button-light"
              href={project.link}
              {...(project.link.startsWith("http")
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
            >
              <Globe size={17} />{" "}
              {project.linkLabel ??
                (project.link.startsWith("http")
                  ? "Visit website"
                  : "Explore the app")}
            </a>
          )}
        </div>
      </header>
      <figure className="case-visual">
        <ProjectVisual project={project} priority />
        {project.imageNote && <figcaption>{project.imageNote}</figcaption>}
      </figure>
      <div className="case-body">
        <aside>
          <p className="eyebrow">Built with</p>
          <ul className="case-stack">
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </aside>
        <div>
          <section>
            <p className="eyebrow orange">The context</p>
            <h2>The problem behind the product.</h2>
            <p>{project.context}</p>
          </section>
          <section>
            <p className="eyebrow orange">My contribution</p>
            <h2>What I worked on.</h2>
            <ul className="contribution-list">
              {project.contributions.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>
          <section className="engineering-note">
            <p className="eyebrow">An engineering detail</p>
            <p>{project.decision}</p>
          </section>
          <section className="scope-note">
            <h2>Scope & status</h2>
            <p>{project.scope}</p>
          </section>
        </div>
      </div>
      <div className="case-next">
        <span>Another piece of the work</span>
        <Link href={`/work/${next.slug}`}>{next.name}</Link>
        <Link href="/#contact" className="text-link">
          Talk about a project
        </Link>
      </div>
    </article>
  );
}
