import { getAllProjects, ProjectGrid } from '@/entities/project';
import { PageHeader, PageSection } from '@/shared/ui';

export function ProjectsPage() {
  return (
    <PageSection labelledBy="projects-heading" blobs={0}>
      {/* Заголовок — LCP первого экрана, без Reveal */}
      <PageHeader
        titleId="projects-heading"
        title="Мои проекты"
        description="Подборка работ: от первых учебных проектов до коммерческих разработок. Исходный код и демо-ссылки прикреплены к каждому проекту."
      />
      <ProjectGrid projects={getAllProjects()} eagerCount={3} />
    </PageSection>
  );
}
