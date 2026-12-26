import { useMemo, useState } from 'react';
import { ProjectCard } from './components/ProjectCard';
import { FILTERS, PROJECTS } from './data/projects';
import type { FilterValue } from './types';

export function App() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return PROJECTS.map((project, index) => ({ project, index })).filter(({ project }) => {
      const matchesCategory = activeFilter === 'all' || project.category === activeFilter;
      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack =
        `${project.title} ${project.categoryLabel} ${project.description} ${project.searchKeywords}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [activeFilter, searchQuery]);

  const isFiltered = searchQuery.trim().length > 0 || activeFilter !== 'all';
  const countLabel = `${visibleProjects.length} ${visibleProjects.length === 1 ? 'project' : 'projects'}`;
  const currentYear = new Date().getFullYear();

  return (
    <>
      <header className="shell topbar">
        <a className="wordmark" href="./" aria-label="Nick Salve home">
          <span className="mark" aria-hidden="true">
            N
          </span>
          <span>Nick Salve</span>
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
              Apps, experiments, films, and other things I couldn&apos;t leave as just an idea. Some
              polished, some still in progress. All made with curiosity.
            </p>
          </div>
          <div className="hero-aside" aria-hidden="true">
            <div className="slate-clapper" />
            <div className="slate-content">
              <div className="slate-meta">
                <span>NS / PORTFOLIO</span>
                <span>TAKE {PROJECTS.length}</span>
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
              <strong>{countLabel}</strong> {isFiltered ? 'matching your filters' : 'to explore'}
            </p>
          </div>

          <div className="toolbar">
            <div className="filters" role="group" aria-label="Filter projects">
              {FILTERS.map((filter) => (
                <button
                  key={filter.value}
                  className="filter"
                  type="button"
                  aria-pressed={activeFilter === filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                >
                  {filter.label}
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

          {visibleProjects.length > 0 ? (
            <div className="project-grid">
              {visibleProjects.map(({ project, index }) => (
                <ProjectCard key={project.href} project={project} index={index} />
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
        <p className="signoff">Made with curiosity, one idea at a time.</p>
      </footer>
    </>
  );
}
