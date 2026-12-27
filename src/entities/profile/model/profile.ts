import type { Profile } from './types';

const SUMMARY =
  'Привет! Я Сергей, frontend-разработчик из Минска. ' +
  '3,5 года коммерческой разработки: интернет-магазины, каталоги, корпоративные сайты и конструктор сайтов. ' +
  'Сейчас — AI-first frontend в digital-агентстве «Комета»: промпт-инжиниринг для SEO и клиентские сайты. ' +
  'Без надуманного опыта и искусственного расширения стека.';

const DETAILS =
  '\n\n' +
  'Собрал 5 приложений на Next.js 16 / React 19 / TypeScript — от fullstack-видеоплатформы ' +
  'на PostgreSQL и Drizzle ORM до приложения с авторизацией и ролями на Prisma и next-auth. ' +
  'Этот сайт — тоже из них: Feature-Sliced Design, тесты Vitest, автодеплой на GitHub Actions.\n' +
  '\n' +
  'Мои инструменты:\n' +
  '• JavaScript (ES6+), TypeScript, React и Next.js\n' +
  '• SCSS, BEM — адаптивная и кроссбраузерная вёрстка, анимации на GSAP\n' +
  '• PostgreSQL, Prisma, Drizzle ORM, next-auth, TanStack Query, Zustand\n' +
  '• Vitest, Testing Library, Feature-Sliced Design, CI/CD (GitHub Actions)\n' +
  '• Git: ветвление и code review, Figma, Vite, AI-инструменты\n' +
  '\n' +
  'Что важно для меня:\n' +
  '• Чистый, понятный код\n' +
  '• Производительность и оптимизация загрузки\n' +
  '• Валидный HTML/CSS, доступность (A11y), SEO\n' +
  '• AI-first подход: промпты и AI-агенты на всех этапах разработки';

export const profile: Profile = {
  fullName: 'Скоромник Сергей Николаевич',
  shortName: 'Сергей Скоромник',
  role: 'Frontend-разработчик',
  location: 'Минск, Беларусь',
  photo: '/images/profile-photo.jpg',
  summary: SUMMARY,
  bio: SUMMARY + DETAILS,
};
