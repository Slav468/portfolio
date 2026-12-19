import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { SITE } from '@/shared/config';
import type { Project } from '../model/types';
import { ProjectCover } from './ProjectCover';

const project: Pick<Project, 'image' | 'title'> = {
  image: '/images/projects/arik.jpg',
  title: 'Тестовый проект',
};

describe('ProjectCover', () => {
  it('loads the image under the basePath', () => {
    const html = renderToStaticMarkup(<ProjectCover project={project} />);

    expect(html).toContain(`${SITE.basePath}${project.image}`);
    expect(html).toContain('Обложка проекта «Тестовый проект»');
  });
});
