/**
 * Experience Types — Rayen Mkadmini Portfolio
 */

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string; // ISO date
  endDate?: string; // ISO date, null = current
  isCurrent: boolean;
  description: string;
  achievements: string[];
  technologies: string[];
  category: 'full-time' | 'freelance' | 'founder' | 'internship' | 'volunteer';
  companyUrl?: string;
  companyLogo?: string;
  order: number;
}

export interface ExperienceTimelineItem {
  date: string;
  label: string;
  type: 'work' | 'education' | 'milestone' | 'project';
  experience?: Experience;
  details?: string;
}