import { describe, it, expect } from 'vitest';
import { certificates } from './certificates';
import { education } from './education';

const unique = (values: string[]) => new Set(values).size === values.length;

describe('certificates', () => {
  it('each certificate has all fields filled', () => {
    expect(certificates.length).toBeGreaterThan(0);
    certificates.forEach((cert) => {
      expect(cert.id).toBeTruthy();
      expect(cert.course).toBeTruthy();
      expect(cert.org).toBeTruthy();
      expect(cert.year).toBeGreaterThan(2015);
    });
  });

  it('points to jpg files in /public/certificates', () => {
    certificates.forEach((cert) => {
      expect(cert.file).toMatch(/^\/certificates\/[a-z0-9-]+\.jpg$/);
    });
  });

  it('has no duplicate ids and is sorted from newest to oldest', () => {
    expect(unique(certificates.map((c) => c.id))).toBe(true);
    const years = certificates.map((c) => c.year);
    expect([...years].sort((a, b) => b - a)).toEqual(years);
  });

  it('every certificate file is linked from an education item', () => {
    const linked = new Set(education.map((e) => e.certificate).filter(Boolean));
    certificates.forEach((cert) => {
      expect(linked.has(cert.file)).toBe(true);
    });
  });
});
