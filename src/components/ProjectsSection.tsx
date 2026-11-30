import { portfolioData } from '../data/portfolio';
import { RevealBlock } from './RevealBlock';

export function ProjectsSection() {
  const publishedProjects = portfolioData.projects.filter(
    (project) => project.published
  );

  return (
    <section
      id="projects"
      className="section-block"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="section-header-grid">
          <RevealBlock>
            <span className="eyebrow">04 // PROJECTS</span>
          </RevealBlock>

          <RevealBlock delayMs={70}>
            <h2 id="projects-heading" className="section-title">
              Technical Projects
            </h2>
          </RevealBlock>
        </div>

        <div className="projects-list">
          {publishedProjects.map((project, index) => {
            const hasScreenshot = project.screenshots.length > 0;
            const hasTech = project.technologies.length > 0;
            const hasStatus = project.status.trim().length > 0;
            const hasContribution = Boolean(project.contribution?.trim());
            const hasGithub = project.githubUrl.trim().length > 0;
            const hasLive = project.liveUrl.trim().length > 0;

            return (
              <RevealBlock key={project.id} delayMs={index * 90}>
                <article
                  className="project-showcase"
                  data-cursor-label="VIEW"
                >
                  <div className="project-visual-pane">
                    {hasScreenshot ? (
                      <figure className="project-screenshot-frame">
                        <img
                          src={project.screenshots[0].src}
                          alt={project.screenshots[0].alt}
                          loading="lazy"
                        />
                      </figure>
                    ) : (
                      <div
                        className="project-blueprint"
                        aria-label={`${project.title} preview plate`}
                      >
                        <div className="blueprint-topbar">
                          <span className="mono-label">
                            BUILD // {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="mono-label">
                            {project.isConsoleApp
                              ? 'CONSOLE CLI'
                              : 'SCREENSHOT PENDING'}
                          </span>
                        </div>

                        <div className="blueprint-canvas">
                          <div className="blueprint-grid-lines" aria-hidden="true" />
                          <div className="blueprint-center">
                            <span className="blueprint-kicker">
                              {project.isConsoleApp ? 'TERMINAL APP' : 'PROJECT'}
                            </span>
                            <span className="blueprint-title">
                              {project.title}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="project-info-pane">
                    <div className="project-meta-top">
                      <span className="mono-label">{project.category}</span>
                      <span className="project-status-badge">
                        {hasStatus ? project.status : 'Learning Project'}
                      </span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-summary">{project.summary}</p>

                    <div className="project-contribution-row">
                      <span className="mono-label">MY CONTRIBUTION</span>
                      {hasContribution ? (
                        <p className="project-contribution-text">
                          {project.contribution}
                        </p>
                      ) : (
                        <p className="project-pending-text">
                          Contribution details — editable in configuration
                        </p>
                      )}
                    </div>

                    <div className="project-details-grid">
                      <div className="project-detail-block">
                        <span className="mono-label">TECH STACK</span>
                        {hasTech ? (
                          <ul className="project-tech-list">
                            {project.technologies.map((tech) => (
                              <li key={tech}>{tech}</li>
                            ))}
                          </ul>
                        ) : (
                          <p className="project-pending-text">
                            Stack details pending
                          </p>
                        )}
                      </div>

                      <div className="project-detail-block">
                        <span className="mono-label">LINKS</span>
                        <div className="project-links-row">
                          {hasGithub ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-action-link"
                              data-cursor-label="OPEN"
                            >
                              GitHub ↗
                            </a>
                          ) : (
                            <span className="link-pending">
                              GitHub URL pending
                            </span>
                          )}

                          {hasLive ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-action-link"
                              data-cursor-label="OPEN"
                            >
                              Live Demo ↗
                            </a>
                          ) : (
                            !project.isConsoleApp && (
                              <span className="link-pending">
                                Live demo pending
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    </div>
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
