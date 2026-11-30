import { portfolioData } from '../data/portfolio';
import { RevealBlock } from './RevealBlock';

export function CuriositySection() {
  const { curiosity } = portfolioData;

  return (
    <section
      id="curiosity"
      className="section-block curiosity-section"
      aria-labelledby="curiosity-heading"
    >
      <div className="container">
        <div className="section-header-grid">
          <RevealBlock>
            <span className="eyebrow">{curiosity.eyebrow}</span>
            <p className="curiosity-subtitle">{curiosity.subtitle}</p>
          </RevealBlock>

          <RevealBlock delayMs={70}>
            <h2 id="curiosity-heading" className="section-title">
              {curiosity.heading}
            </h2>
            <p className="section-lead">{curiosity.disclaimer}</p>
          </RevealBlock>
        </div>

        <RevealBlock delayMs={110}>
          <ul
            className="curiosity-board"
            aria-label="Topics I want to explore in the future"
          >
            {curiosity.topics.map((item, idx) => (
              <li key={item.id} className="curiosity-item">
                <span className="curiosity-index">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="curiosity-topic">{item.topic}</span>
                <span className="curiosity-arrow" aria-hidden="true">
                  ↗
                </span>
              </li>
            ))}
          </ul>
        </RevealBlock>
      </div>
    </section>
  );
}
