import { projects } from '@/entities/project';
import { ROUTES } from '@/shared/config';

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
    '3,5 года коммерческой разработки: интернет-магазины, каталоги, корпоративные сайты и конструктор сайтов. ' +
    'Сейчас — AI-first frontend в digital-агентстве «Комета»: промпт-инжиниринг для SEO и клиентские сайты. ' +
    'Собрал 5 приложений на Next.js 16 / React 19 / TypeScript — от fullstack-видеоплатформы до приложения с авторизацией и ролями. ' +
    'Работаю из Минска — удалённо и в офисе.',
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
    value: '3,5',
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
    description: 'На Next.js 16 / React 19 / TypeScript',
    icon: 'apps',
  },
];
