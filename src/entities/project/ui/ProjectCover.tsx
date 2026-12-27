import { withBasePath } from '@/shared/config';
import { cx } from '@/shared/lib';
import type { Project } from '../model/types';
import styles from './project-cover.module.scss';

export interface ProjectCoverProps {
  project: Pick<Project, 'image' | 'title'>;
  className?: string;
  /** Обложка в первом экране: грузится сразу и с высоким приоритетом */
  priority?: boolean;
  /** Ширина слота для выбора размера браузером (srcset sizes). По умолчанию — ячейка сетки */
  sizes?: string;
}

/**
 * Обложка проекта. Если файла картинки нет, остаётся заглушка — градиент с
 * символом `</>` (слои фона в project-cover.module.scss: картинка лежит
 * поверх и закрывает заглушку, когда загрузилась).
 *
 * Картинка — настоящий <img> внутри <picture>: webp с fallback на jpg,
 * адаптивные размеры (960w / 1170w / 1280w), нативный
 * lazy-loading вне первого экрана.
 */
export function ProjectCover({ project, className, priority = false, sizes }: ProjectCoverProps) {
  const base = project.image.replace(/\.jpg$/, '');
  const jpg = withBasePath(project.image);
  const webp = withBasePath(`${base}.webp`);
  const webp960 = withBasePath(`${base}-960.webp`);
  const webp1170 = withBasePath(`${base}-1170.webp`);

  return (
    <div className={cx(styles.cover, className)} role="img" aria-label={`Обложка проекта «${project.title}»`}>
      <picture className={styles.coverImage}>
        <source
          type="image/webp"
          srcSet={`${webp960} 960w, ${webp1170} 1170w, ${webp} 1280w`}
          sizes={sizes ?? '(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 33vw'}
        />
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
