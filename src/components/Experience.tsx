import { experience } from "@/lib/portfolio";
export default function Experience() {
  return (
    <section
      id="experience"
      className="experience-section wrap"
      aria-labelledby="experience-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow orange">Along the way</p>
          <h2 id="experience-title">Experience, in practice.</h2>
        </div>
        <p>
          Building products, taking responsibility,
          <br />
          {" "}
          and helping others grow.
        </p>
      </div>
      <div className="experience-list">
        {experience.map((item) => (
          <article className="experience-row" key={item.company + item.role}>
            <p className="experience-period">{item.period}</p>
            <div className="experience-position">
              <h3>{item.company}</h3>
              <p>{item.role}</p>
            </div>
            <div className="experience-description">
              <p>{item.description}</p>
              <ul className="tag-list">
                {item.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
