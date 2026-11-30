import { portfolioData } from '../data/portfolio';
import { RevealBlock } from './RevealBlock';

export function AboutSection() {
  const { about } = portfolioData;
  const visibleDetails = about.editableDetails.filter(
    (detail) => detail.published && detail.value.trim().length > 0
  );

  return (
    <section id="about" className="section-block" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header-grid">
          <RevealBlock>
            <span className="eyebrow">{about.eyebrow}</span>
            {visibleDetails.length > 0 && (
              <dl className="about-meta-list">
                {visibleDetails.map((detail) => (
                  <div key={detail.label} className="about-meta-item">
                    <dt>{detail.label}</dt>
                    <dd>{detail.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </RevealBlock>

          <RevealBlock delayMs={70}>
            <h2 id="about-heading" className="section-title">
              {about.headline}
            </h2>

            <div className="about-body">
              {about.sentences.map((sentence, index) => (
                <p key={index}>{sentence}</p>
              ))}
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
