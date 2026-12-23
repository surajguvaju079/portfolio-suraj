import Image from "next/image";
import { BrainCircuit, Braces, Database, Network } from "lucide-react";
import { skillGroups } from "@/lib/portfolio";
const CAPABILITY_ICONS = {
  ai: BrainCircuit,
  api: Braces,
  database: Database,
  rag: Network,
};

export default function About() {
  return (
    <section
      id="about"
      className="about-section wrap"
      aria-labelledby="about-title"
    >
      <div className="about-copy">
        <p className="eyebrow orange">A little about me</p>
        <h2 id="about-title">
          I like getting
          <br />
          the details <em>right.</em>
        </h2>
        <p>
          I’m a software engineer based in Kathmandu. My work moves between
          mobile apps, backend services, and the infrastructure that keeps them
          running.
        </p>
        <p>
          The interesting problems often sit between those layers: keeping a
          restaurant taking orders offline, opening the right screen from a
          notification, or getting a printer to work with an Android device.
        </p>
        <p>
          I’m studying Computer Engineering at Kathford, and I teach computer
          science at Access Academy. Explaining a problem clearly is part of how
          I learn to solve it.
        </p>
        <div className="about-footnote">
          <span className="about-mark" aria-hidden="true">
            sg.
          </span>
          <span>
            Thoughtful about the interface.
            <br />
            Curious about everything underneath.
          </span>
        </div>
      </div>
      <div className="skills-panel">
        <div className="skills-heading">
          <p className="eyebrow">What I work with</p>
          <a
            href="https://github.com/surajguvaju079"
            target="_blank"
            rel="noreferrer"
          >
            Stack on GitHub
          </a>
        </div>
        {skillGroups.map((group) => (
          <div className="skill-row" key={group.title}>
            <h3>{group.title}</h3>
            <ul className="skill-badges" aria-label={group.title + " tools"}>
              {group.tools.map((tool) => {
                const Icon = CAPABILITY_ICONS[tool.icon ?? "api"];
                return (
                  <li key={tool.name}>
                    {tool.badge ? (
                      <Image
                        src={tool.badge.src}
                        alt={tool.name}
                        width={tool.badge.width}
                        height={tool.badge.height}
                        unoptimized
                        className="skill-logo"
                      />
                    ) : (
                      <span className="skill-capability">
                        <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
                        {tool.name}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <div className="education-note">
          <span>Currently studying</span>
          <strong>B.E. Computer Engineering</strong>
          <p>
            Kathford International College · Tribhuvan University
            <br />
            2023–2027, expected
          </p>
        </div>
      </div>
    </section>
  );
}
