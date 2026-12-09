import type { Metadata } from "next";
import CVLibrary from "@/components/CVLibrary";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "CV Library",
  description:
    "Download Suraj Guvaju’s CV for app developer, backend developer, full-stack developer, and DevOps engineer opportunities.",
  alternates: { canonical: "/cv" },
};
export default function CVPage() {
  return (
    <div className="cv-page wrap">
      <header className="page-intro">
        <p className="eyebrow orange">The application, made relevant</p>
        <h1>
          Same engineer.
          <br />
          <em>A sharper focus.</em>
        </h1>
        <p>
          Choose the version that fits your role. Each CV brings the most
          relevant skills and project work to the front.
        </p>
      </header>
      <CVLibrary />
      <div className="cv-contact-note">
        <p>Need to discuss the experience behind the CV?</p>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </div>
    </div>
  );
}
