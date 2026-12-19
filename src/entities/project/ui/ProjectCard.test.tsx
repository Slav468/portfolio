import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Project } from '../model/types';
import { ProjectCard } from './ProjectCard';

const project: Project = {
  id: '1',
  title: 'Тестовый проект',
  slug: 'test-project',
  category: 'web',
  description: 'Описание тестового проекта',
  shortDescription: 'Тестовый проект',
  stack: ['HTML5', 'CSS3'],
  features: ['Тестовая функция'],
  specs: [{ label: 'Тип', value: 'тестовый проект' }],
  image: '/images/projects/test-project.jpg',
  featured: false,
  createdAt: '2024-01-01',
};

const render = (partial: Partial<Project>) =>
  renderToStaticMarkup(<ProjectCard project={{ ...project, ...partial }} />);

describe('ProjectCard', () => {
  it('renders the GitHub link when the project has a repository', () => {
    expect(render({ githubUrl: 'https://github.com/Slav468/arik' })).toContain(
      'href="https://github.com/Slav468/arik"'
    );
  });

  it('renders no repository link when the project has none', () => {
    const html = render({});

    expect(html).not.toContain('github.com');
    expect(html).not.toContain('undefined');
  });
});
