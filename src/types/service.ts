/**
 * Service Types — Rayen Mkadmini Portfolio
 */

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  category: 'development' | 'design' | 'ai' | 'consulting';
  features: ServiceFeature[];
  process?: ServiceProcessStep[];
  technologies?: string[];
  deliverables?: string[];
  timeline?: string;
  pricing?: 'fixed' | 'hourly' | 'retainer' | 'custom';
  startingPrice?: string;
  isActive: boolean;
  order: number;
  // SEO
  seoTitle?: string;
  seoDescription?: string;
}

export interface ServiceFeature {
  title: string;
  description: string;
  icon?: string;
}

export interface ServiceProcessStep {
  step: number;
  title: string;
  description: string;
  duration?: string;
  deliverables?: string[];
}

export interface ServiceCategory {
  value: 'development' | 'design' | 'ai' | 'consulting';
  label: string;
  description: string;
  icon: string;
  color: string;
}