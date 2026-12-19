import { describe, it, expect } from 'vitest';
import { profileStats } from '@/entities/profile';
import { resolveTechKey } from '@/shared/ui';
import { projects } from '@/entities/project';
import { HERO_STATS, HERO_TECH } from './hero-content';

describe('hero content', () => {
  it('has an icon for every floating technology', () => {
    HERO_TECH.forEach((name) => expect(resolveTechKey(name)).toBeDefined());
  });

  it('derives the projects count from real data', () => {
    expect(HERO_STATS[0].value).toBe(`${projects.length}+`);
  });

  it('shows the same experience figure as the profile stats', () => {
    const heroYears = HERO_STATS.find((stat) => stat.icon === 'years');
    const aboutYears = profileStats.find((stat) => stat.label === heroYears?.label);

    expect(aboutYears).toBeDefined();
    expect(heroYears?.value).toBe(aboutYears?.number);
  });
});
