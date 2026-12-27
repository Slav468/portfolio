import { Fragment } from 'react';
import { REVEAL_STAGGER_MS, Reveal } from '@/shared/ui';
import { cx } from '@/shared/lib';
import type { Project } from '../model/types';
import { ProjectCard } from './ProjectCard';
import styles from './project-grid.module.scss';

export interface ProjectGridProps {
  projects: Project[];
  /** Фиксированное число колонок. Без него — адаптивно: 1 → 2 → 3 */
  columns?: 1 | 2 | 3;
  /** Растягивать избранные проекты на две колонки */
  emphasizeFeatured?: boolean;
  /** Обложки первых N карточек грузятся сразу (первый экран) */
  eagerCount?: number;
  className?: string;
}

// Каскад считается внутри ряда: карточка, появившаяся в зоне видимости одна,
// не должна ждать задержки карточек выше по странице
const MAX_COLUMNS = 3;

export function ProjectGrid({
  projects,
  columns,
  emphasizeFeatured = true,
  eagerCount = 0,
  className,
}: ProjectGridProps) {
  return (
    <section className={cx(styles.grid, columns && styles[`cols${columns}`], className)}>
      {projects.map((project, index) => {
        const wide = emphasizeFeatured && project.featured;
        const priority = index < eagerCount;
        const itemClass = cx(styles.item, wide && styles.wide);
        // Приоритетные карточки (первый экран) — без Reveal: обложка — LCP,
        // JS-гейт видимости задерживал её отрисовку до гидрации
        const item = priority ? (
          <div className={itemClass}>
            <ProjectCard project={project} featured={wide} priority />
          </div>
        ) : (
          <Reveal
            key={project.id}
            delay={(index % MAX_COLUMNS) * REVEAL_STAGGER_MS}
            className={itemClass}
          >
            <ProjectCard project={project} featured={wide} />
          </Reveal>
        );
        return (
          <Fragment key={project.id}>
            {item}
          </Fragment>
        );
      })}
    </section>
  );
}
