import type { SkillGroup } from './types';

export const skills: SkillGroup[] = [
  {
    id: 'skills-frontend',
    title: 'Frontend',
    items: [
      'React',
      'Next.js 16',
      'TypeScript',
      'JavaScript (ES6+)',
      'Zustand',
      'TanStack Query',
      'react-hook-form + zod',
      'HTML5',
      'CSS3',
    ],
  },
  {
    id: 'skills-styling',
    title: 'Стилизация и UI',
    items: [
      'SCSS (SASS)',
      'BEM',
      'Адаптивная вёрстка',
      'Кроссбраузерность',
      'Доступность (a11y)',
      'SEO-разметка',
      'Tailwind CSS',
    ],
  },
  {
    id: 'skills-api',
    title: 'API и Backend',
    items: [
      'DOM API',
      'localStorage',
      'cookies',
      'IntersectionObserver',
      'PostgreSQL',
      'Prisma',
      'Drizzle ORM',
      'next-auth',
    ],
  },
  {
    id: 'skills-testing',
    title: 'Тестирование и архитектура',
    items: ['Vitest', 'Testing Library', 'Feature-Sliced Design', 'CI/CD (GitHub Actions)'],
  },
  {
    id: 'skills-animation',
    title: 'Анимация и UI',
    items: ['GSAP', 'CSS-транзишены', 'Keyframes', 'Swiper', 'Fancybox', 'lightGallery', 'noUiSlider'],
  },
  {
    id: 'skills-tools',
    title: 'Инструменты и рабочий процесс',
    items: [
      'Git: ветвление и code review',
      'GitHub',
      'Vite',
      'npm',
      'Figma',
      'Browser DevTools',
      'Промпт-инжиниринг',
      'AI-инструменты',
    ],
  },
  {
    id: 'skills-soft',
    title: 'Личные качества',
    items: [
      'Решение проблем',
      'Командная работа',
      'Code review',
      'Тайм-менеджмент',
      'Критическое мышление',
      'Самообучение',
      'Внимание к деталям',
      'Техническая коммуникация',
    ],
  },
  {
    id: 'skills-languages',
    title: 'Языки',
    items: [
      'Русский — родной',
      'Белорусский — C2 (в совершенстве)',
      'Английский — A2 (элементарный)',
    ],
  },
];
