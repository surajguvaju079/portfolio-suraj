import { skillGroups } from "@/lib/portfolio";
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
        <p className="eyebrow">What I work with</p>
        {skillGroups.map((group) => (
          <div className="skill-row" key={group.title}>
            <h3>{group.title}</h3>
            <p>{group.items}</p>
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
