import { portfolioData } from "../data/data";

function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section className="skills-section" id="skill" aria-labelledby="skills-title">
      <div className="skills-inner">
        <header className="skills-heading" data-reveal>
          <p className="skills-eyebrow">{skills.eyebrow}</p>
          <h2 id="skills-title">{skills.title}</h2>
        </header>

        <div className="skills-grid">
          {skills.groups.map((group, index) => (
            <article className="skill-card" key={group.title} data-reveal>
              <span className="skill-number" aria-hidden="true">
                0{index + 1}
              </span>
              <h3>{group.title}</h3>
              <ul className="skill-list">
                {group.skills.map((skill) => (
                  <li key={skill.name}>
                    <i className={skill.icon} aria-hidden="true" />
                    <span>{skill.name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
