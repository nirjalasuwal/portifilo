import { portfolioData } from '../data/portfolio';
import { RevealBlock } from './RevealBlock';

export function HackathonSection() {
  const publishedHackathons = portfolioData.hackathons.filter(
    (item) => item.published
  );

  if (publishedHackathons.length === 0) return null;

  return (
    <section
      id="hackathons"
      className="section-block"
      aria-labelledby="hackathons-heading"
    >
      <div className="container">
        <div className="section-header-grid">
          <RevealBlock>
            <span className="eyebrow">03 // HACKATHONS</span>
          </RevealBlock>

          <RevealBlock delayMs={70}>
            <h2 id="hackathons-heading" className="section-title">
              Hackathon Participation
            </h2>
          </RevealBlock>
        </div>

        <div className="hackathon-grid">
          {publishedHackathons.map((entry, idx) => {
            const hasPhoto = Boolean(entry.photoSrc?.trim());
            const hasCert = Boolean(
              entry.certificateSrc?.trim() || entry.certificateUrl?.trim()
            );

            return (
              <RevealBlock key={entry.id} delayMs={idx * 80}>
                <article className="hackathon-card">
                  <div className="hackathon-card-top">
                    <span className="mono-label">
                      ENTRY // {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="hackathon-year">{entry.year}</span>
                  </div>

                  <h3 className="hackathon-name">{entry.name}</h3>

                  <dl className="hackathon-meta">
                    <div>
                      <dt>Role</dt>
                      <dd>{entry.role || 'Pending'}</dd>
                    </div>
                    <div>
                      <dt>Project</dt>
                      <dd>{entry.projectName || 'Pending'}</dd>
                    </div>
                  </dl>

                  <p className="hackathon-desc">{entry.description}</p>

                  {(hasPhoto || hasCert) && (
                    <div className="hackathon-media-row">
                      {hasPhoto && entry.photoSrc && (
                        <figure className="hackathon-photo">
                          <img
                            src={entry.photoSrc}
                            alt={
                              entry.photoAlt || `${entry.name} event photograph`
                            }
                            loading="lazy"
                          />
                        </figure>
                      )}
                      {hasCert && (
                        <a
                          href={entry.certificateUrl || entry.certificateSrc}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-action-link"
                          data-cursor-label="OPEN"
                        >
                          View Certificate ↗
                        </a>
                      )}
                    </div>
                  )}
                </article>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
