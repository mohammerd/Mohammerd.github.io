import { describe, expect, it } from 'vitest';

import { getProject, projects } from '../projects';

describe('project register', () => {
  it('contains the four independent projects in the intended order', () => {
    expect(projects.map((project) => project.title)).toEqual([
      'AgroGuardAI',
      'Hypervisor-Zero',
      'Atlas Quant',
      'Salsabil',
    ]);
  });

  it('has unique, URL-safe slugs', () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);

    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it('gives linked projects valid HTTPS destinations and every project detail sections', () => {
    for (const project of projects) {
      for (const link of project.links ?? []) {
        expect(new URL(link.url).protocol).toBe('https:');
        expect(link.label.length).toBeGreaterThan(0);
      }

      expect(project.desc.length).toBeGreaterThan(30);
      expect(project.sections.length).toBeGreaterThan(0);

      for (const section of project.sections) {
        expect(section.heading.length).toBeGreaterThan(0);
        expect(section.paragraphs.length).toBeGreaterThan(0);
      }
    }
  });

  it('resolves known projects and returns undefined for an unknown slug', () => {
    expect(getProject('agroguardai')?.title).toBe('AgroGuardAI');
    expect(getProject('atlas-quant')?.title).toBe('Atlas Quant');
    expect(getProject('salsabil')?.title).toBe('Salsabil');
    expect(getProject('not-a-project')).toBeUndefined();
  });

  it('keeps project maturity and external-link availability explicit', () => {
    expect(getProject('agroguardai')?.stage).toMatch(/chatbot prototype/i);
    expect(getProject('hypervisor-zero')?.stage).toMatch(/prototype/i);
    expect(getProject('atlas-quant')?.stage).toMatch(
      /research foundation implemented/i,
    );
    expect(getProject('salsabil')?.stage).toMatch(/early development/i);
    expect(getProject('atlas-quant')?.links).toBeUndefined();
    expect(getProject('salsabil')?.links).toBeUndefined();
  });
});
