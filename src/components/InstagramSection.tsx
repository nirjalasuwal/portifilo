import { portfolioData } from '../data/portfolio';
import { RevealBlock } from './RevealBlock';

export function InstagramSection() {
  const { instagram } = portfolioData;
  const hasUsername = instagram.username.trim().length > 0;
  const hasUrl = instagram.profileUrl.trim().length > 0;

  return (
    <section
      id="instagram"
      className="section-block instagram-section"
      aria-labelledby="instagram-heading"
    >
      <div className="container">
        <RevealBlock>
          <div className="instagram-card">
            <div className="instagram-left">
              <span className="eyebrow">{instagram.eyebrow}</span>
              <h2 id="instagram-heading" className="instagram-heading">
                {instagram.heading}
              </h2>
              <p className="instagram-sub">{instagram.supportingText}</p>
            </div>

            <div className="instagram-right">
              <div className="instagram-handle-row">
                <svg
                  className="instagram-icon"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="2.75"
                    y="2.75"
                    width="18.5"
                    height="18.5"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="4.25"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <circle cx="17.35" cy="6.65" r="1.15" fill="currentColor" />
                </svg>

                <span className="instagram-handle">
                  {hasUsername ? instagram.username : '@who_caress5'}
                </span>
              </div>

              <a
                href={
                  hasUrl
                    ? instagram.profileUrl
                    : 'https://www.instagram.com/who_caress5/'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial"
                data-cursor-label="OPEN"
              >
                <span>{instagram.ctaLabel}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
