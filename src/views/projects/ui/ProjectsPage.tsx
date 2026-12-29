import { getAllProjects, ProjectGrid } from '@/entities/project';
import { ROUTES } from '@/shared/config';
import { ButtonLink, PageHeader, PageSection } from '@/shared/ui';
import styles from './projects-page.module.scss';

const PROJECTS_DESCRIPTION =
  'Проекты frontend-разработчика: коммерческие интернет-магазины, каталоги и корпоративные сайты — ' +
  'и пет-проекты на React и Next.js. У каждого: описание, стек, исходный код на GitHub и живое демо.';

export function ProjectsPage() {
  return (
    <PageSection labelledBy="projects-heading" blobs={0}>
      {/* Заголовок — LCP первого экрана, без Reveal */}
      <PageHeader
        titleId="projects-heading"
        title="Мои проекты"
        description={PROJECTS_DESCRIPTION}
      />
      <ProjectGrid projects={getAllProjects()} eagerCount={3} />
      <ButtonLink href={ROUTES.home} variant="text" className={styles.back}>
        ← Вернуться на главную
      </ButtonLink>
    </PageSection>
  );
}
