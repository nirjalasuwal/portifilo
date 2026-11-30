import { portfolioData } from '../data/portfolio';
import { RevealBlock } from './RevealBlock';

export function ExperienceSection() {
  const publishedExperiences = portfolioData.experiences.filter(
    (item) => item.published
  );

  return (
    <section
      id="experience"
      className="section-block"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className="section-header-grid">
          <RevealBlock>
            <span className="eyebrow">02 // EXPERIENCE</span>
          </RevealBlock>

          <RevealBlock delayMs={70}>
            <h2 id="experience-heading" className="section-title">
              Organizing &amp; Involvement
            </h2>
          </RevealBlock>
        </div>

        <div className="timeline-ledger">
          {publishedExperiences.map((exp, index) => {
            const hasRole = exp.role.trim().length > 0;
            const hasResponsibilities = exp.responsibilities.length > 0;

            return (
              <RevealBlock key={exp.id} delayMs={index * 80}>
                <article className="timeline-row">
                  <div className="timeline-index-col">
                    <span className="timeline-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="timeline-timeframe">{exp.timeframe}</span>
                    {exp.location && (
                      <span className="timeline-location">{exp.location}</span>
                    )}
                  </div>

                  <div className="timeline-content-col">
                    <div className="timeline-title-bar">
                      <div>
                        <p className="timeline-context">{exp.context}</p>
                        <h3 className="timeline-org">{exp.organization}</h3>
                      </div>

                      <div className="timeline-role-wrap">
                        {hasRole ? (
                          <span className="timeline-role">{exp.role}</span>
                        ) : (
                          <span className="timeline-role is-pending">
                            Role details pending
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="timeline-summary">{exp.summary}</p>

                    {hasResponsibilities ? (
                      <ul className="timeline-responsibilities">
                        {exp.responsibilities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="timeline-pending-note">
                        Specific responsibilities &amp; contributions — editable in configuration.
                      </p>
                    )}
                  </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
