import { projects } from '@/entities/project';
import { ROUTES } from '@/shared/config';
import { experienceYears } from '@/shared/lib';

export type HeroStatIcon = 'projects' | 'years' | 'tech' | 'apps';

export interface HeroStat {
  value: string;
  label: string;
  description: string;
  icon: HeroStatIcon;
  trend?: { value: string; positive?: boolean };
}

export const HERO_CONTENT = {
  kicker: 'Frontend-разработчик',
  title: 'Сергей Скоромник',
  description:
    'Frontend-разработчик из Минска. Превращаю макеты в быстрые и аккуратные интерфейсы: ' +
    'лендинги, интернет-магазины, корпоративные сайты — и SPA на React и Next.js. ' +
    'Веду задачу от макета до продакшена, практикую AI-first подход в работе. ' +
    'В портфолио — 35+ проектов с открытым кодом; открыт к удалённой работе и новым проектам.',
  primaryCta: { label: 'Проекты', href: ROUTES.projects },
  githubCta: { label: 'GitHub', href: 'https://github.com/Slav468' },
} as const;

/** Технологии для плавающих иконок на фоне (порядок = порядок слотов). */
export const HERO_TECH = [
  'Next.js',
  'React',
  'TypeScript',
  'JavaScript',
  'CSS3',
  'SCSS',
  'Vite',
  'Figma',
  'Git',
  'GitHub',
  'HTML5',
  'jQuery',
] as const;

export const HERO_STATS: readonly HeroStat[] = [
  {
    value: `${projects.length}+`,
    label: 'Проектов',
    description: 'В портфолио: от лендингов до SPA',
    icon: 'projects',
  },
  {
    value: experienceYears(),
    label: 'Года опыта',
    description: 'Коммерческая разработка с августа 2023 года',
    icon: 'years',
  },
  {
    value: '40+',
    label: 'Технологий и инструментов',
    description: 'React, TypeScript, Next.js, SCSS, BEM, PostgreSQL и др.',
    icon: 'tech',
  },
  {
    value: '5',
    label: 'Личных приложений',
    description: 'На актуальном стеке React и Next.js',
    icon: 'apps',
  },
];
