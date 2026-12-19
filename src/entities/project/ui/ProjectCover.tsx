import type { CSSProperties } from 'react';
import { withBasePath } from '@/shared/config';
import { cx } from '@/shared/lib';
import type { Project } from '../model/types';
import styles from './project-cover.module.scss';

export interface ProjectCoverProps {
  project: Pick<Project, 'image' | 'title'>;
  className?: string;
}

/**
 * Обложка проекта. Если файла картинки нет, остаётся заглушка — градиент с
 * символом `</>` (слои фона в project-cover.module.scss: картинка лежит
 * поверх и закрывает заглушку, когда загрузилась).
 */
export function ProjectCover({ project, className }: ProjectCoverProps) {
  return (
    <div
      className={cx(styles.cover, className)}
      style={{ '--cover-image': `url("${withBasePath(project.image)}")` } as CSSProperties}
      role="img"
      aria-label={`Обложка проекта «${project.title}»`}
    />
  );
}
