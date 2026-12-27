import { withBasePath } from '@/shared/config';
import { cx } from '@/shared/lib';
import type { Project } from '../model/types';
import styles from './project-cover.module.scss';

export interface ProjectCoverProps {
  project: Pick<Project, 'image' | 'title'>;
  className?: string;
  /** Обложка в первом экране: грузится сразу и с высоким приоритетом */
  priority?: boolean;
}

/**
 * Обложка проекта. Если файла картинки нет, остаётся заглушка — градиент с
 * символом `</>` (слои фона в project-cover.module.scss: картинка лежит
 * поверх и закрывает заглушку, когда загрузилась).
 *
 * Картинка — настоящий <img> внутри <picture>: webp с fallback на jpg и
 * нативный lazy-loading вне первого экрана.
 */
export function ProjectCover({ project, className, priority = false }: ProjectCoverProps) {
  const jpg = withBasePath(project.image);
  const webp = withBasePath(project.image.replace(/\.jpg$/, '.webp'));

  return (
    <div className={cx(styles.cover, className)} role="img" aria-label={`Обложка проекта «${project.title}»`}>
      <picture className={styles.coverImage}>
        <source srcSet={webp} type="image/webp" />
        <img
          src={jpg}
          alt=""
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
        />
      </picture>
    </div>
  );
}
