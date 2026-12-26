export type ProjectCategory = 'app' | 'site' | 'experiment' | 'film';

export type FilterValue = 'all' | ProjectCategory;

export interface Project {
  title: string;
  href: string;
  category: ProjectCategory;
  categoryLabel: string;
  description: string;
  searchKeywords: string;
}

export interface FilterOption {
  value: FilterValue;
  label: string;
}
