import type { AccentColor, Project } from '../types';

interface ProjectCardProps {
  project: Project;
  index: number;
  accent: AccentColor;
}

export function ProjectCard({ project, index, accent }: ProjectCardProps) {
  const formattedIndex = String(index + 1).padStart(2, '0');

  return (
    <a
      className="project-card"
      data-accent={accent}
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="card-top">
        <span className="card-index">{formattedIndex}</span>
        <span className="card-arrow" aria-hidden="true">
          ↗
        </span>
      </div>
      <p className="card-category">{project.categoryLabel}</p>
      <h3>{project.title}</h3>
      <p className="card-description">{project.description}</p>
    </a>
  );
}
