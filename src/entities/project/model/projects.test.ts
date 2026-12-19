import { describe, it, expect } from 'vitest';
import { projects } from './projects';

// Страница проекта не должна быть «пустой»: описание, список сделанного
// и таблица характеристик заполняются для каждого проекта
const MIN_FEATURES = 4;
const MIN_SPECS = 5;

describe('projects', () => {
  it('every project has a detailed description, features and specs', () => {
    projects.forEach((project) => {
      expect(project.description.length, project.slug).toBeGreaterThan(200);
      expect(project.features.length, project.slug).toBeGreaterThanOrEqual(MIN_FEATURES);
      expect(project.specs.length, project.slug).toBeGreaterThanOrEqual(MIN_SPECS);
    });
  });

  it('features and spec labels are unique within a project and not empty', () => {
    projects.forEach((project) => {
      expect(new Set(project.features).size, project.slug).toBe(project.features.length);
      expect(new Set(project.specs.map(({ label }) => label)).size, project.slug).toBe(
        project.specs.length
      );
      project.features.forEach((feature) => expect(feature.trim(), project.slug).toBe(feature));
      project.specs.forEach(({ label, value }) => {
        expect(label.trim(), project.slug).toBe(label);
        expect(value.length, project.slug).toBeGreaterThan(0);
      });
    });
  });

  it('stack has no duplicates', () => {
    projects.forEach((project) => {
      expect(new Set(project.stack).size, project.slug).toBe(project.stack.length);
    });
  });
});
