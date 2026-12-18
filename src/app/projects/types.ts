export interface Project {
  readonly title: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly projectLink: string;
  readonly demoLink: string;
  readonly image: string;
  readonly category?: string;
}

export interface ProjectsTabsProps {
  categories: readonly string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  className?: string;
}

export interface ProjectsGridProps {
  projects: readonly Project[];
  className?: string;
}

export interface ProjectCardProps {
  project: Project;
  index?: number;
  onViewDetails?: () => void;
}

export interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}