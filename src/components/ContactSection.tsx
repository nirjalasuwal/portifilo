import { useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { RevealBlock } from './RevealBlock';

export function ContactSection() {
  const { contact, instagram } = portfolioData;
  const hasEmail = contact.email.trim().length > 0;
  const hasLinkedin = contact.linkedinUrl.trim().length > 0;
  const hasGithub = contact.githubUrl.trim().length > 0;
  const hasInstagramUrl = instagram.profileUrl.trim().length > 0;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!hasEmail) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      className="section-block contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="section-header-grid">
          <RevealBlock>
            <span className="eyebrow">{contact.eyebrow}</span>
          </RevealBlock>

          <RevealBlock delayMs={70}>
            <h2 id="contact-heading" className="section-title">
              {contact.heading}
            </h2>
            <p className="section-lead">{contact.intro}</p>
          </RevealBlock>
        </div>

        <div className="contact-merged-grid">
          <RevealBlock delayMs={100}>
            <div className="contact-ledger">
              <div className="contact-row">
                <span className="contact-label mono-label">EMAIL</span>
                <div className="contact-value-wrap">
                  <a
                    href={hasEmail ? `mailto:${contact.email}` : 'mailto:'}
                    className="contact-primary-link"
                    data-cursor-label="OPEN"
                  >
                    {hasEmail ? contact.email : 'Send Email via Mail Client ↗'}
                  </a>
                  {hasEmail ? (
                    <button
                      type="button"
                      className="copy-pill"
                      onClick={handleCopyEmail}
                    >
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  ) : (
                    <span className="contact-pending-note">
                      Address updating soon
                    </span>
                  )}
                </div>
              </div>

              <div className="contact-row">
                <span className="contact-label mono-label">LINKEDIN</span>
                <div className="contact-value-wrap">
                  {hasLinkedin ? (
                    <a
                      href={contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-primary-link"
                      data-cursor-label="OPEN"
                    >
                      LinkedIn Profile ↗
                    </a>
                  ) : (
                    <span className="contact-pending-note">
                      Profile link updating soon
                    </span>
                  )}
                </div>
              </div>

              <div className="contact-row">
                <span className="contact-label mono-label">GITHUB</span>
                <div className="contact-value-wrap">
                  {hasGithub ? (
                    <a
                      href={contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-primary-link"
                      data-cursor-label="OPEN"
                    >
                      GitHub Profile ↗
                    </a>
                  ) : (
                    <span className="contact-pending-note">
                      Profile link updating soon
                    </span>
                  )}
                </div>
              </div>
            </div>
          </RevealBlock>

          <RevealBlock delayMs={150}>
            <aside
              className="instagram-promo-panel"
              aria-label="Instagram profile"
            >
              <div className="instagram-panel-top">
                <span className="eyebrow">{instagram.eyebrow}</span>
                <svg
                  className="instagram-icon"
                  width="22"
                  height="22"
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
              </div>

              <h3 className="instagram-heading-compact">
                {instagram.heading}
              </h3>
              <p className="instagram-sub-compact">
                {instagram.supportingText}
              </p>

              <div className="instagram-panel-footer">
                <span className="instagram-handle-chip">
                  {instagram.username || '@handle'}
                </span>

                <a
                  href={
                    hasInstagramUrl
                      ? instagram.profileUrl
                      : 'https://www.instagram.com/'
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
            </aside>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
