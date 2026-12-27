export type ProjectSectionId =
  | 'sustainability'
  | 'film'
  | 'maker'
  | 'games'
  | 'creative'
  | 'misc';

export type FilterValue = 'all' | ProjectSectionId;

export type AccentColor = 'teal' | 'orange' | 'magenta';

export interface ProjectSection {
  id: ProjectSectionId;
  label: string;
  filterLabel: string;
  subtitle: string;
  accent: AccentColor;
}

export interface Project {
  title: string;
  href: string;
  section: ProjectSectionId;
  categoryLabel: string;
  description: string;
  searchKeywords: string;
}
