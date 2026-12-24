import { describe, it, expect } from 'vitest';
import { projectsData, getProjectBySlug, getFeaturedProjects } from './projects';

describe('projects data layer', () => {
  it('contains unique slugs for every project', () => {
    const slugs = projectsData.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('resolves known project slugs and returns undefined for unknown slugs', () => {
    expect(getProjectBySlug('nuqyan')?.title).toBe('NUQYAN');
    expect(getProjectBySlug('darkgym')?.category).toBe('web-app');
    expect(getProjectBySlug('does-not-exist')).toBeUndefined();
  });

  it('returns only featured projects from getFeaturedProjects', () => {
    const featured = getFeaturedProjects();
    expect(featured.length).toBeGreaterThan(0);
    expect(featured.every((p) => p.isFeatured)).toBe(true);
  });
});
