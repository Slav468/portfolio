import { getAllProjects, ProjectGrid } from '@/entities/project';
import { PageHeader, PageSection } from '@/shared/ui';

const PROJECTS_DESCRIPTION =
  'Проекты frontend-разработчика: коммерческие интернет-магазины, каталоги и корпоративные сайты — ' +
  'и пет-проекты на React, Next.js 16 и TypeScript. У каждого: описание, стек, исходный код на GitHub и живое демо.';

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
    </PageSection>
  );
}
