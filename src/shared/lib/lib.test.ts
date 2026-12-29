import { describe, it, expect } from 'vitest';
import { cx, formatMonthYear, experienceYears, experienceYearsLabel } from './index';

describe('cx', () => {
  it('joins truthy values and skips falsy ones', () => {
    expect(cx('a', false, undefined, null, 'b', '')).toBe('a b');
  });

  it('returns an empty string when nothing is passed', () => {
    expect(cx()).toBe('');
  });
});

describe('formatMonthYear', () => {
  it('formats an ISO date in Russian without timezone drift', () => {
    expect(formatMonthYear('2024-11-01')).toMatch(/ноябрь 2024/);
    expect(formatMonthYear('2025-01-01')).toMatch(/январь 2025/);
  });
});

describe('experienceYears', () => {
  const start = new Date(2023, 7, 1);

  it('counts from career start rounded to half a year', () => {
    // 40 месяцев = 3,33 года → округление к 3,5
    expect(experienceYears(start, new Date(2026, 11, 29))).toBe('3,5');
    // 46 месяцев = 3,83 года → округление к 4
    expect(experienceYears(start, new Date(2027, 5, 1))).toBe('4');
  });

  it('labels with correct Russian plurals', () => {
    expect(experienceYearsLabel(start, new Date(2026, 11, 29))).toBe('3,5 года');
    expect(experienceYearsLabel(start, new Date(2027, 5, 1))).toBe('4 года');
    expect(experienceYearsLabel(new Date(2019, 0, 1), new Date(2024, 0, 1))).toBe('5 лет');
  });
});
