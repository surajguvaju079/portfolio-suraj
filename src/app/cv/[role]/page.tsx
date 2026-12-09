import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import { profile } from "@/lib/portfolio";
import {
  education,
  isResumeRole,
  resumeFilename,
  resumeRoles,
  resumes,
} from "@/lib/resumes";
import PrintButton from "@/components/PrintButton";

export function generateStaticParams() {
  return resumeRoles.map((role) => ({ role }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ role: string }>;
}): Promise<Metadata> {
  const { role } = await params;
  return isResumeRole(role)
    ? {
        title: `${resumes[role].title} CV`,
        description: resumes[role].summary,
        alternates: { canonical: `/cv/${role}` },
      }
    : {};
}
export default async function ResumePage({
  params,
}: {
  params: Promise<{ role: string }>;
}) {
  const { role } = await params;
  if (!isResumeRole(role)) notFound();
  const resume = resumes[role];
  return (
    <div className="resume-page">
      <div className="resume-toolbar wrap">
        <Link href="/cv" className="text-link">
          CV library
        </Link>
        <div>
          <PrintButton />
          <a
            className="button button-orange"
            href={`/cv/${resumeFilename(role)}`}
            download
          >
            <Download size={17} /> Download PDF
          </a>
        </div>
      </div>
      <article
        className="resume-document"
        aria-label={`${profile.name} ${resume.title} CV`}
      >
        <div className="resume-sheet">
          <header className="resume-header">
            <h1>{profile.name}</h1>
            <p className="resume-job-title">{resume.title}</p>
            <p className="resume-contact">
              {profile.location}
              <span> · </span>
              <a href="tel:+9779841951005">{profile.phone}</a>
              <span> · </span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
            <p className="resume-web-links">
              <a href={profile.website}>surajguvaju.com.np</a>
              <span> · </span>
              <a href={profile.github}>github.com/surajguvaju079</a>
              <span> · </span>
              <a href={profile.linkedin}>linkedin.com/in/surajguvaju</a>
            </p>
          </header>
          <section className="resume-section">
            <h2>Professional summary</h2>
            <p>{resume.summary}</p>
          </section>
          <section className="resume-section">
            <h2>Technical skills</h2>
            <dl className="resume-skills">
              {resume.skills.map((skill) => (
                <div key={skill.label}>
                  <dt>{skill.label}:</dt>
                  <dd>{skill.value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="resume-section">
            <h2>Professional experience</h2>
            {resume.experience.slice(0, 4).map((item) => (
              <div className="resume-entry" key={item.company + item.title}>
                <div className="resume-entry-heading">
                  <h3>{item.company}</h3>
                  <span>{item.period}</span>
                </div>
                <p className="resume-position">{item.title}</p>
                <ul>
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
          <footer className="resume-sheet-footer">
            <span>Suraj Guvaju · {resume.title}</span>
            <span>1 / 2</span>
          </footer>
        </div>
        <div className="resume-sheet">
          <header className="resume-continuation">
            <span>{profile.name}</span>
            <span>{resume.title}</span>
          </header>
          <section className="resume-section">
            <h2>Selected engineering projects</h2>
            {resume.projects.map((project) => (
              <div className="resume-entry resume-project" key={project.name}>
                <h3>{project.name}</h3>
                <p className="resume-project-stack">{project.stack}</p>
                <ul>
                  {project.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {project.url && (
                  <a className="resume-project-url" href={project.url}>
                    {project.url.replace("https://", "")}
                  </a>
                )}
              </div>
            ))}
          </section>
          <section className="resume-section">
            <h2>Teaching & coordination</h2>
            {resume.experience.slice(4).map((item) => (
              <div className="resume-entry" key={item.company}>
                <div className="resume-entry-heading">
                  <h3>{item.company}</h3>
                  <span>{item.period}</span>
                </div>
                <p className="resume-position">{item.title}</p>
                <ul>
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
          <section className="resume-section">
            <h2>Education</h2>
            {education.map((item) => (
              <div className="resume-entry" key={item.qualification}>
                <div className="resume-entry-heading">
                  <h3>{item.qualification}</h3>
                  <span>{item.detail}</span>
                </div>
                <p>{item.institution}</p>
              </div>
            ))}
          </section>
          {role === "full-stack-developer" && (
            <section className="resume-section">
              <h2>Additional work</h2>
              <p>
                Academic data-mining study covering regression, classification,
                clustering, and association analysis on a reproducible
                50,000-record used-vehicle sample. Additional project details
                and repositories are available at{" "}
                <a href={profile.website}>surajguvaju.com.np</a>.
              </p>
            </section>
          )}
          <footer className="resume-sheet-footer">
            <span>
              {profile.email} · {profile.phone}
            </span>
            <span>2 / 2</span>
          </footer>
        </div>
      </article>
    </div>
  );
}
