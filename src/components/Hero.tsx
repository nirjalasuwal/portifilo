import { portfolioData } from '../data/portfolio';
import { HeroComposition } from './HeroComposition';

export function Hero() {
  const { identity, navigation } = portfolioData;

  return (
    <section id="home" className="hero-section" aria-label="Introduction">
      <div className="container">
        <div className="hero-topbar">
          <span className="mono-label">FOLIO // NS—2026</span>
          <span className="mono-label">COMPUTER ENGINEERING · EVENTS · DESIGN</span>
        </div>

        <div className="hero-grid">
          <div className="hero-main">
            <h1 className="hero-name">{identity.name}</h1>

            <p className="hero-tagline">
              HAVE THE{' '}
              <span className="hero-tagline-accent">audacity</span> TO DO
              ANYTHING.
            </p>

            <p className="hero-role-line">{identity.roleLine}</p>

            <p className="hero-intro">{identity.shortIntro}</p>

            <div className="hero-actions">
              <a
                href="#about"
                className="btn-editorial"
                data-cursor-label="EXPLORE"
              >
                <span>Explore</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M8 2.5V13.5M8 13.5L3.5 9M8 13.5L12.5 9"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  />
                </svg>
              </a>

              <a href="#projects" className="btn-ghost" data-cursor-label="EXPLORE">
                Projects
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <HeroComposition />
          </div>
        </div>

        <nav className="hero-index-strip" aria-label="Quick section jump">
          <span className="mono-label hero-index-label">INDEX</span>
          <div className="hero-index-links">
            {navigation
              .filter((item) => item.id !== 'home')
              .map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="hero-index-link"
                >
                  <span className="hero-index-num">{item.index}</span>
                  <span>{item.label}</span>
                </a>
              ))}
          </div>
        </nav>
      </div>
    </section>
  );
}
