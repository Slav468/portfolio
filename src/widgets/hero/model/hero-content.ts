import { projects } from '@/entities/project';
import { ROUTES } from '@/shared/config';

export type HeroStatIcon = 'projects' | 'years' | 'tech' | 'quality';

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
    'Собрал 5 приложений на Next.js 16 / React 19 / TypeScript — от fullstack-видеоплатформы до приложения с авторизацией и ролями.',
  primaryCta: { label: 'Проекты', href: ROUTES.projects },
  githubCta: { label: 'ГитХаб', href: 'https://github.com/Slav468' },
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
    label: 'Лет опыта',
    description: 'Коммерческая разработка с августа 2023 года',
    icon: 'years',
  },
  {
    value: '15+',
    label: 'Технологий',
    description: 'React, TS, Next, SCSS, Vite и др.',
    icon: 'tech',
  },
  {
    value: '100%',
    label: 'Качество кода',
    description: 'Типизация, линтинг, тесты, a11y',
    icon: 'quality',
  },
];
