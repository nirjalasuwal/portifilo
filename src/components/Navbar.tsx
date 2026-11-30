import { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { ThemeMode } from '../hooks/useTheme';

interface NavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const activeNav =
    portfolioData.navigation.find((item) => item.id === activeSection) ??
    portfolioData.navigation[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-locked', menuOpen);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('nav-locked');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a
          href="#home"
          className="brand-lockup"
          aria-label="Nirjala Suwal — Back to top"
        >
          <span className="brand-mark">{portfolioData.identity.monogram}</span>
          <span className="brand-meta">
            <span className="brand-name">Nirjala Suwal</span>
            <span className="brand-active-indicator">
              {activeNav.index} / {activeNav.label}
            </span>
          </span>
        </a>

        <div className="header-right-group">
          <nav className="desktop-nav" aria-label="Primary navigation">
            {portfolioData.navigation.map((item) => {
              const isActive = item.id === activeSection;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  <span className="nav-index">{item.index}</span>
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            data-cursor-label={theme === 'dark' ? 'LIGHT' : 'DARK'}
          >
            {theme === 'dark' ? (
              <svg
                className="theme-toggle-icon"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="4.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M12 2.5V5M12 19V21.5M2.5 12H5M19 12H21.5M5.3 5.3L7.1 7.1M16.9 16.9L18.7 18.7M18.7 5.3L16.9 7.1M7.1 16.9L5.3 18.7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg
                className="theme-toggle-icon"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M20.2 14.4A8.5 8.5 0 0 1 9.6 3.8a8.5 8.5 0 1 0 10.6 10.6Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            <span className="theme-toggle-text">
              {theme === 'dark' ? 'Light' : 'Dark'}
            </span>
          </button>

          <button
            type="button"
            className={`mobile-menu-toggle ${menuOpen ? 'is-open' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              menuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="menu-toggle-label">
              {menuOpen ? 'Close' : 'Menu'}
            </span>
            <span className="menu-toggle-bars" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="container mobile-drawer-inner">
          <div className="mobile-drawer-topbar">
            <p className="mono-label">NAVIGATION // INDEX</p>
            <button
              type="button"
              className="theme-toggle-btn"
              tabIndex={menuOpen ? 0 : -1}
              onClick={onToggleTheme}
            >
              <span>Theme: {theme === 'dark' ? 'Dark' : 'Light'}</span>
            </button>
          </div>

          <nav className="mobile-nav-list" aria-label="Mobile navigation">
            {portfolioData.navigation.map((item) => {
              const isActive = item.id === activeSection;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`mobile-nav-link ${isActive ? 'is-active' : ''}`}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="mobile-nav-index">{item.index}</span>
                  <span className="mobile-nav-text">{item.label}</span>
                  <span className="mobile-nav-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="mobile-drawer-footer">
            <p className="hero-tagline-mini">
              {portfolioData.identity.tagline}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
