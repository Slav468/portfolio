import { PROJECT_CATEGORY_LABELS, ProjectCover, type Project } from '@/entities/project';
import { ROUTES } from '@/shared/config';
import { formatMonthYear } from '@/shared/lib';
import {
  Breadcrumbs,
  ButtonLink,
  Card,
  IconSlot,
  PageHeader,
  PageSection,
  REVEAL_STAGGER_MS,
  Reveal,
  SectionHeading,
  Tag,
} from '@/shared/ui';
import styles from './project-detail-page.module.scss';

import GithubIcon from '@/shared/assets/icons/tech/github.svg';
import ExternalLinkIcon from '@/shared/assets/icons/actions/external-link.svg';

export interface ProjectDetailPageProps {
  project: Project;
}

/** Абзацы описания разделены в данных пустой строкой */
export function splitParagraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

export function ProjectDetailPage({ project }: ProjectDetailPageProps) {
  const {
    title,
    description,
    shortDescription,
    category,
    createdAt,
    stack,
    features,
    specs,
    githubUrl,
    demoUrl,
  } = project;

  return (
    <PageSection labelledBy="project-title" blobs={0}>
      <article>
        <Breadcrumbs
          items={[
            { label: 'Главная', href: ROUTES.home },
            { label: 'Проекты', href: ROUTES.projects },
            { label: title },
          ]}
        />

        {/* Заголовок и обложка — LCP первого экрана, без Reveal (как на других страницах) */}
        <div className={styles.meta}>
          <Tag variant="accent">{PROJECT_CATEGORY_LABELS[category]}</Tag>
          <time className={styles.date} dateTime={createdAt}>
            {formatMonthYear(createdAt)}
          </time>
        </div>
        <PageHeader titleId="project-title" title={title} description={shortDescription} />

        <div className={styles.content}>
          <ProjectCover project={project} className={styles.cover} priority sizes="(max-width: 1023px) 92vw, 66vw" />
          <Reveal delay={REVEAL_STAGGER_MS} className={styles.info}>
            <section aria-labelledby="project-stack-heading">
              <SectionHeading id="project-stack-heading">Используемые технологии</SectionHeading>
              <ul className={styles.stack}>
                {stack.map((tech) => (
                  <Tag key={tech} as="li">
                    {tech}
                  </Tag>
                ))}
              </ul>
            </section>

            {(githubUrl || demoUrl) && (
              <div className={styles.actions}>
                {githubUrl && (
                  <ButtonLink href={githubUrl} variant="outline">
                    Открыть на GitHub
                    <IconSlot size="1.25rem" brand>
                      <GithubIcon />
                    </IconSlot>
                  </ButtonLink>
                )}
                {demoUrl && (
                  <ButtonLink href={demoUrl} variant="outline">
                    Посмотреть демо
                    <IconSlot size="1.25rem">
                      <ExternalLinkIcon />
                    </IconSlot>
                  </ButtonLink>
                )}
              </div>
            )}

            <section aria-labelledby="project-about-heading">
              <SectionHeading id="project-about-heading">О проекте</SectionHeading>
              {splitParagraphs(description).map((paragraph) => (
                <p key={paragraph} className={styles.paragraph}>
                  {paragraph}
                </p>
              ))}
            </section>
          </Reveal>
        </div>

        <div className={styles.details}>
          <Reveal className={styles.detailsItem}>
            <Card as="section" variant="panel" aria-labelledby="project-features-heading">
              <SectionHeading id="project-features-heading">Что сделано</SectionHeading>
              <ul className={styles.features}>
                {features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </Card>
          </Reveal>

          <Reveal delay={REVEAL_STAGGER_MS} className={styles.detailsItem}>
            <Card as="section" variant="panel" aria-labelledby="project-specs-heading">
              <SectionHeading id="project-specs-heading">Технические характеристики</SectionHeading>
              <dl className={styles.specs}>
                {specs.map(({ label, value }) => (
                  <div key={label} className={styles.spec}>
                    <dt className={styles.specLabel}>{label}</dt>
                    <dd className={styles.specValue}>{value}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          </Reveal>
        </div>

        <footer className={styles.footer}>
          <ButtonLink href={ROUTES.projects} variant="text">
            ← Назад к проектам
          </ButtonLink>
          <ButtonLink href={ROUTES.home} variant="text" className={styles.homeLink}>
            ← Вернуться на главную
          </ButtonLink>
        </footer>
      </article>
    </PageSection>
  );
}
