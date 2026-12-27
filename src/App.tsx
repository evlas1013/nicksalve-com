import { useMemo, useState } from 'react';
import { ProjectCard } from './components/ProjectCard';
import { PROJECTS, SECTIONS } from './data/projects';
import type { FilterValue } from './types';

export function App() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const groupedSections = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    let runningIndex = 0;

    return SECTIONS.filter((section) => activeFilter === 'all' || section.id === activeFilter)
      .map((section) => {
        const items = PROJECTS.filter((project) => {
          if (project.section !== section.id) return false;
          if (!query) return true;

          const haystack =
            `${project.title} ${project.categoryLabel} ${project.description} ${project.searchKeywords} ${section.label}`.toLowerCase();
          return haystack.includes(query);
        }).map((project) => ({ project, index: runningIndex++ }));

        return { section, items };
      })
      .filter((group) => group.items.length > 0);
  }, [activeFilter, searchQuery]);

  const totalVisible = groupedSections.reduce((sum, group) => sum + group.items.length, 0);
  const isFiltered = searchQuery.trim().length > 0 || activeFilter !== 'all';
  const countLabel = `${totalVisible} ${totalVisible === 1 ? 'project' : 'projects'}`;
  const currentYear = new Date().getFullYear();

  return (
    <>
      <header className="shell topbar">
        <a className="wordmark" href="./" aria-label="Nick Salve home">
          <span className="mark" aria-hidden="true">
            N
          </span>
          <span className="wordmark-text">
            <span>Nick Salve</span>
            <span className="wordmark-tagline">Software Engineer | Filmmaker | Sustainability</span>
          </span>
        </a>
        <nav className="topnav" aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <span className="availability">Always making things</span>
        </nav>
      </header>

      <main>
        <section className="shell hero" aria-labelledby="hero-title">
          <div>
            <p className="eyebrow">Personal projects / assorted side quests</p>
            <h1 id="hero-title">
              I make stuff.
              <br />
              <em>Here it is.</em>
            </h1>
            <p className="hero-copy">
              Apps, hardware builds, films, music, and other things I couldn&apos;t leave as just an
              idea. Some polished, some still in progress. All made with curiosity.
            </p>
            <div className="hero-links" aria-label="Social links">
              <a
                className="social-pill"
                href="https://www.youtube.com/@nicksalve"
                target="_blank"
                rel="noopener noreferrer"
              >
                YouTube · @nicksalve
              </a>
              <a
                className="social-pill"
                href="https://www.youtube.com/@evlasproductions"
                target="_blank"
                rel="noopener noreferrer"
              >
                YouTube · @evlasproductions
              </a>
              <a
                className="social-pill"
                href="https://bsky.app/profile/nicksalve.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Bluesky · @nicksalve.com
              </a>
            </div>
          </div>
          <div className="hero-aside" aria-hidden="true">
            <div className="slate-clapper" />
            <div className="slate-content">
              <div className="slate-meta">
                <span>NS / PORTFOLIO</span>
                <span>{SECTIONS.length} GROUPS</span>
              </div>
              <span className="hero-number">
                <span>{PROJECTS.length}</span>
                <small>things on the internet</small>
              </span>
              <div className="slate-footer">
                <span>SCENE 01</span>
                <span>ROLLING</span>
              </div>
            </div>
          </div>
        </section>

        <section className="shell projects" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">The project pile</p>
              <h2 id="projects-title">Pick a side quest.</h2>
            </div>
            <p className="project-total">
              <strong>{countLabel}</strong>{' '}
              {isFiltered ? 'matching your filters' : `across ${SECTIONS.length} themes`}
            </p>
          </div>

          <div className="toolbar">
            <div className="filters" role="group" aria-label="Filter projects">
              <button
                className="filter"
                type="button"
                aria-pressed={activeFilter === 'all'}
                onClick={() => setActiveFilter('all')}
              >
                Everything
              </button>
              {SECTIONS.map((section) => (
                <button
                  key={section.id}
                  className="filter"
                  type="button"
                  aria-pressed={activeFilter === section.id}
                  onClick={() => setActiveFilter(section.id)}
                >
                  {section.filterLabel}
                </button>
              ))}
            </div>
            <label className="search">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.2 4.2" />
              </svg>
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Find a project..."
                autoComplete="off"
                aria-label="Search projects"
              />
            </label>
          </div>

          {groupedSections.length > 0 ? (
            <div className="section-stack">
              {groupedSections.map(({ section, items }) => (
                <div
                  key={section.id}
                  className="section-group"
                  data-accent={section.accent}
                  aria-labelledby={`section-${section.id}`}
                >
                  <div className="section-group-header">
                    <div>
                      <h3 id={`section-${section.id}`} className="section-group-title">
                        <span className="section-dot" aria-hidden="true" />
                        {section.label}
                      </h3>
                      <p className="section-group-subtitle">{section.subtitle}</p>
                    </div>
                    <span className="section-group-count">
                      {items.length} {items.length === 1 ? 'project' : 'projects'}
                    </span>
                  </div>
                  <div className="project-grid">
                    {items.map(({ project, index }) => (
                      <ProjectCard
                        key={project.href}
                        project={project}
                        index={index}
                        accent={section.accent}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-state" role="status">
              Nothing here yet. Try another search.
            </p>
          )}
        </section>
      </main>

      <footer className="shell footer">
        <p>© {currentYear} Nick Salve</p>
        <div className="footer-links" aria-label="Social links">
          <a href="https://www.youtube.com/@nicksalve" target="_blank" rel="noopener noreferrer">
            YouTube (@nicksalve)
          </a>
          <a
            href="https://www.youtube.com/@evlasproductions"
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube (@evlasproductions)
          </a>
          <a href="https://bsky.app/profile/nicksalve.com" target="_blank" rel="noopener noreferrer">
            Bluesky (@nicksalve.com)
          </a>
        </div>
        <p className="signoff">Made with curiosity, one idea at a time.</p>
      </footer>
    </>
  );
}
