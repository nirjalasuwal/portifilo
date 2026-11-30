import { portfolioData } from '../data/portfolio';
import { RevealBlock } from './RevealBlock';

export function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      className="section-block"
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className="section-header-grid">
          <RevealBlock>
            <span className="eyebrow">{skills.eyebrow}</span>
          </RevealBlock>

          <RevealBlock delayMs={80}>
            <h2 id="skills-heading" className="section-title">
              {skills.heading}
            </h2>
            <p className="section-lead">{skills.intro}</p>
          </RevealBlock>
        </div>

        <div className="skills-matrix">
          {skills.categories.map((category, index) => (
            <RevealBlock key={category.id} delayMs={index * 90}>
              <article className="skill-column">
                <div className="skill-column-header">
                  <span className="mono-label">
                    CAT // {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="skill-category-title">{category.title}</h3>
                  <p className="skill-category-subtitle">{category.subtitle}</p>
                </div>

                <ul className="skill-token-list">
                  {category.items.map((skill) => (
                    <li key={skill} className="skill-token">
                      <span className="skill-token-dot" aria-hidden="true" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
