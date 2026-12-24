/**
 * Skill Types — Rayen Mkadmini Portfolio
 */

export type SkillCategory =
  | 'frontend'
  | 'backend'
  | 'database'
  | 'ai-automation'
  | 'devops'
  | 'cybersecurity'
  | 'design'
  | 'business';

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  yearsOfExperience?: number;
  description?: string;
  icon?: string;
  color?: string;
  // Evidence
  projects?: string[]; // Project slugs where this skill was used
  certifications?: string[];
  // Display
  isHighlighted: boolean;
  order: number;
}

export interface SkillCategoryConfig {
  value: SkillCategory;
  label: string;
  description: string;
  icon: string;
  color: string;
  order: number;
}

export const SKILL_CATEGORIES: SkillCategoryConfig[] = [
  {
    value: 'frontend',
    label: 'Frontend Development',
    description: 'Modern web interfaces and user experiences',
    icon: 'code',
    color: '#61dafb',
    order: 1,
  },
  {
    value: 'backend',
    label: 'Backend Development',
    description: 'Server-side logic, APIs, and architecture',
    icon: 'server',
    color: '#339933',
    order: 2,
  },
  {
    value: 'database',
    label: 'Database Engineering',
    description: 'Data modeling, optimization, and management',
    icon: 'database',
    color: '#336791',
    order: 3,
  },
  {
    value: 'ai-automation',
    label: 'AI & Automation',
    description: 'Machine learning, LLMs, and workflow automation',
    icon: 'cpu',
    color: '#d4a853',
    order: 4,
  },
  {
    value: 'devops',
    label: 'DevOps & Infrastructure',
    description: 'CI/CD, cloud, containers, and observability',
    icon: 'cloud',
    color: '#2496ed',
    order: 5,
  },
  {
    value: 'cybersecurity',
    label: 'Cybersecurity',
    description: 'Application security, compliance, and hardening',
    icon: 'shield',
    color: '#dc3545',
    order: 6,
  },
  {
    value: 'design',
    label: 'UI/UX & Graphic Design',
    description: 'Visual design, user research, and brand identity',
    icon: 'palette',
    color: '#e91e63',
    order: 7,
  },
  {
    value: 'business',
    label: 'Business & Entrepreneurship',
    description: 'Product strategy, leadership, and growth',
    icon: 'briefcase',
    color: '#6f42c1',
    order: 8,
  },
] as const;

export const SKILL_LEVELS: { value: SkillLevel; label: string; color: string }[] = [
  { value: 'expert', label: 'Expert', color: '#d4a853' },
  { value: 'advanced', label: 'Advanced', color: '#22c55e' },
  { value: 'intermediate', label: 'Intermediate', color: '#3b82f6' },
  { value: 'beginner', label: 'Beginner', color: '#a3a3a3' },
] as const;