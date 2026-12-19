import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Project } from '@/entities/project';
import { ProjectDetailPage } from './ProjectDetailPage';

const project: Project = {
  id: 'test',
  title: 'Тест — лендинг',
  slug: 'test',
  category: 'web',
  description: 'Первый абзац описания.\n\nВторой абзац описания.',
  shortDescription: 'Короткое описание.',
  stack: ['HTML5', 'SCSS'],
  features: ['Слайдер на Swiper', 'Форма с валидацией'],
  specs: [
    { label: 'Страниц', value: '1' },
    { label: 'Сборка', value: 'Vite' },
  ],
  image: '/images/projects/test.jpg',
  githubUrl: 'https://github.com/Slav468/test',
  demoUrl: 'https://example.com/',
  featured: false,
  createdAt: '2025-01-23',
};

const html = renderToStaticMarkup(<ProjectDetailPage project={project} />);
const position = (text: string) => html.indexOf(text);

describe('ProjectDetailPage', () => {
  it('shows the short description as a lead and the full description after the links', () => {
    const lead = position(project.shortDescription);
    const github = position(`href="${project.githubUrl}"`);
    const demo = position(`href="${project.demoUrl}"`);
    const description = position('Первый абзац описания.');

    expect(lead).toBeGreaterThan(-1);
    expect(lead).toBeLessThan(github);
    expect(github).toBeLessThan(demo);
    expect(demo).toBeLessThan(description);
  });

  it('splits the description into paragraphs', () => {
    const paragraphs = html.match(/<p class="[^"]*paragraph[^"]*">/g) ?? [];
    expect(paragraphs).toHaveLength(2);
    expect(html).toContain('Второй абзац описания.');
  });

  it('lists what was done', () => {
    const list = html.slice(position('Что сделано'));
    project.features.forEach((feature) => expect(list).toContain(feature));
  });

  it('renders the technical characteristics as a definition list', () => {
    const table = html.slice(position('Технические характеристики'));
    expect(table).toContain('<dl');
    project.specs.forEach(({ label, value }) => {
      expect(table).toContain(`<dt class="`);
      expect(table).toContain(`${label}</dt>`);
      expect(table).toContain(`${value}</dd>`);
    });
  });

  it('labels each section by its heading', () => {
    [
      'project-stack-heading',
      'project-about-heading',
      'project-features-heading',
      'project-specs-heading',
    ].forEach((id) => expect(html).toContain(`id="${id}"`));
  });
});
