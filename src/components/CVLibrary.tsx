"use client";
import { useState } from "react";
import Link from "next/link";
import { Download, FileText } from "lucide-react";
import {
  resumeRoles,
  resumes,
  resumeFilename,
  type ResumeRole,
} from "@/lib/resumes";

export default function CVLibrary() {
  const [active, setActive] = useState<ResumeRole>("full-stack-developer");
  const resume = resumes[active];
  return (
    <div className="cv-library">
      <div
        className="cv-tabs"
        role="tablist"
        aria-label="Choose a CV for a role"
      >
        {resumeRoles.map((role) => (
          <button
            key={role}
            id={`tab-${role}`}
            role="tab"
            aria-selected={active === role}
            aria-controls={`panel-${role}`}
            tabIndex={active === role ? 0 : -1}
            onClick={() => setActive(role)}
            onKeyDown={(event) => {
              if (
                ["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)
              ) {
                event.preventDefault();
                const index = resumeRoles.indexOf(role);
                const nextIndex =
                  event.key === "Home"
                    ? 0
                    : event.key === "End"
                    ? resumeRoles.length - 1
                    : (index +
                        (event.key === "ArrowRight" ? 1 : -1) +
                        resumeRoles.length) %
                      resumeRoles.length;
                const next = resumeRoles[nextIndex];
                setActive(next);
                document.getElementById(`tab-${next}`)?.focus();
              }
            }}
          >
            {resumes[role].shortTitle}
          </button>
        ))}
      </div>
      <div
        className="cv-panel"
        role="tabpanel"
        id={`panel-${active}`}
        aria-labelledby={`tab-${active}`}
        tabIndex={0}
      >
        <div className="cv-panel-main">
          <span className="cv-file-icon">
            <FileText size={28} strokeWidth={1.4} />
          </span>
          <p className="eyebrow orange">Focused CV · PDF · A4</p>
          <h2>{resume.title}</h2>
          <p className="cv-subtitle">{resume.subtitle}</p>
          <p className="cv-summary">{resume.summary}</p>
          <div className="cv-download-actions">
            <a
              href={`/cv/${resumeFilename(active)}`}
              download
              className="button button-orange"
            >
              <Download size={17} /> Download PDF
            </a>
            <Link className="button button-outline" href={`/cv/${active}`}>
              Read CV online
            </Link>
          </div>
          <div className="cv-extra-downloads">
            <a
              href={`/cv/${resumeFilename(active).replace(".pdf", ".docx")}`}
              download
            >
              Editable Word copy
            </a>
            <a href="/cv/Suraj-Guvaju-CV-Pack.zip" download>
              Download all four CVs
            </a>
          </div>
          <p className="cv-file-detail">
            Selectable text. Clear sections. Ready to attach to an application.
          </p>
        </div>
        <aside className="cv-panel-aside">
          <p className="eyebrow">Inside this version</p>
          {resume.skills.map((skill) => (
            <div key={skill.label}>
              <h3>{skill.label}</h3>
              <p>{skill.value}</p>
            </div>
          ))}
          <p className="cv-projects-label">Selected project evidence</p>
          <ul>
            {resume.projects.map((p) => (
              <li key={p.name}>{p.name.split(" — ")[0]}</li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
