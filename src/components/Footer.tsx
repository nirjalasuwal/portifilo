import { portfolioData } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-statement">
          <span className="mono-label">MANIFESTO</span>
          <p className="footer-tagline">{portfolioData.identity.tagline}</p>
        </div>

        <div className="footer-meta">
          <span className="mono-label">
            © {year} {portfolioData.identity.name}
          </span>
          <a href="#home" className="footer-top-link">
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
