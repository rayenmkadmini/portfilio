/**
 * Project Types — Rayen Mkadmini Portfolio
 */

export type ProjectStatus = 'completed' | 'in-progress' | 'planned' | 'archived';
export type ProjectCategory =
  | 'web-app'
  | 'mobile-app'
  | 'desktop-app'
  | 'api'
  | 'ai-ml'
  | 'design'
  | 'automation'
  | 'business-software'
  | 'open-source';

export interface ProjectTech {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'devops' | 'ai' | 'design' | 'other';
  icon?: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
}

export interface ProjectLink {
  type: 'demo' | 'repository' | 'case-study' | 'article' | 'video';
  url: string;
  label: string;
  isPrivate?: boolean;
  external?: boolean;
}

export interface ProjectFeature {
  title: string;
  description: string;
  icon?: string;
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  problem: string;
  solution: string;
  technicalArchitecture?: string;
  role: string;
  category: ProjectCategory;
  status: ProjectStatus;
  technologies: ProjectTech[];
  features: ProjectFeature[];
  images: ProjectImage[];
  links: ProjectLink[];
  startDate: string; // ISO date
  endDate?: string; // ISO date
  isFeatured: boolean;
  order: number;
  // SEO
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: string;
}

export interface ProjectFilter {
  categories: ProjectCategory[];
  technologies: string[];
  statuses: ProjectStatus[];
}

export interface ProjectsPageData {
  projects: Project[];
  categories: { value: ProjectCategory; label: string; count: number }[];
  technologies: { name: string; count: number }[];
  stats: {
    total: number;
    completed: number;
    inProgress: number;
    featured: number;
  };
}