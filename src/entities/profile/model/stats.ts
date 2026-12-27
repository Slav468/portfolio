import type { ProfileStat } from './types';

export const profileStats: ProfileStat[] = [
  {
    // Число подставляется фактическое — в AboutPage по массиву проектов портфолио
    number: '10+',
    label: 'Проектов',
    description: 'В портфолио: коммерческие и личные проекты',
  },
  {
    number: '3,5',
    label: 'Года опыта',
    description: 'Коммерческая разработка с августа 2023 года',
  },
  {
    number: '5',
    label: 'Личных приложений',
    description: 'На Next.js 16 / React 19 / TypeScript',
  },
  {
    number: '40+',
    label: 'Технологий и инструментов',
    description: 'React, TypeScript, Next.js, SCSS, BEM, PostgreSQL и др.',
  },
];
