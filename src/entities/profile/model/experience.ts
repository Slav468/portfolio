import type { ExperienceItem } from './types';

export const experience: ExperienceItem[] = [
  {
    id: 'exp-cometa',
    role: 'AI-инженер веб-проектов',
    company: 'Комета — digital-агентство',
    period: 'Август 2026 — настоящее время',
    location: 'Минск, Беларусь',
    stack: 'Промпт-инжиниринг, оркестрация AI-агентов, HTML, CSS, JavaScript, PHP, SQL, SSH, Git',
    description:
      'Digital-агентство «Комета»: поисковое продвижение, SMM, разработка и поддержка сайтов клиентов. Работаю как самозанятый. ' +
      'Веду 9 клиентских сайтов через конвейер AI-агентов, медианный срок выполнения задачи — 2,5 дня. ' +
      'Проектирую и ставлю задания агентам: пишу брифинги и техпланы, задаю критерии приёмки и сам проверяю результат. ' +
      'Промпт-инжиниринг для SEO: готовлю ТЗ под поисковые запросы, верстаю и выкладываю SEO-тексты категорий, статей и FAQ. ' +
      'Поддержка и доработка сайтов: лендинги и разделы «с нуля», правки контента и интеграции, ' +
      'деплой стенд → прод по SSH (rsync, SQL, urlrewrite), тех. аудит сайтов и проверка медицинских сайтов ' +
      'по правилам Минздрава и РКН. ' +
      'Клиентские ниши: интернет-магазин сантехники, паркет, загородный отдых, стоматология, демонтаж, фотостудия, энергосбережение.',
  },
  {
    id: 'exp-personal',
    role: 'Frontend Developer (React / Next.js)',
    company: 'Личные проекты',
    period: 'Июль 2026 — настоящее время',
    location: 'Минск, Беларусь',
    stack: 'TypeScript, Next.js App Router, React 19, PostgreSQL, Drizzle ORM, Prisma, next-auth, Tailwind CSS, TanStack Query, Zustand, Vitest, Node.js',
    description:
      'Пет-проекты на актуальном стеке React/Next.js — все на TypeScript и Next.js App Router. ' +
      'YouTube Clone — fullstack-видеоплатформа на Next.js 16: PostgreSQL + Drizzle ORM (11 таблиц), серверные действия, ' +
      'загрузка видео в S3 по presigned-URL, TanStack Query, Zustand, тесты Vitest и Testing Library. ' +
      '«Татарская кухня» — приложение с рецептами: Prisma 7, PostgreSQL, авторизация next-auth 5 с ролями (JWT), Tailwind CSS 4, деплой на Vercel. ' +
      'Сайт-портфолио — Next.js 16 / React 19, SCSS Modules, Feature-Sliced Design, Vitest, автодеплой GitHub Actions. ' +
      'QR Work — генератор и сканер QR-кодов на React 19 + React Router 7 (Vite). ' +
      'Frontend AI Framework — CLI-инструмент для AI-агентов, Node.js/TypeScript.',
  },
  {
    id: 'exp-1',
    role: 'Frontend-разработчик',
    company: 'ЧУП Компания Яр (yar-studio.com)',
    period: 'Июнь 2025 — Июль 2026',
    location: 'Минск, Беларусь',
    stack: 'JavaScript, HTML, CSS, SCSS (SASS), BEM, jQuery, Git, Figma, Vite, GSAP, Swiper, Fancybox, lightGallery, noUiSlider, Яндекс SmartCaptcha',
    description: 'Разрабатывал и поддерживал пользовательские интерфейсы для коммерческих веб-проектов. Участвовал в полном цикле разработки: от анализа макетов до интеграции и оптимизации. Выполнял адаптивную и кроссбраузерную верстку для 10+ коммерческих проектов (корпоративные сайты, лендинги, каталоги). Разрабатывал UI-компоненты на HTML, SCSS (SASS), BEM и JavaScript. Реализовывал анимации с использованием GSAP, CSS transitions и keyframes. Оптимизировал загрузку страниц: SVG-спрайты, lazy-loading, оптимизация CSS. Интегрировал Яндекс SmartCaptcha в клиентскую часть. Работал с браузерными API: localStorage, sessionStorage, cookies, MutationObserver, IntersectionObserver. Настраивал и дорабатывал библиотеки: Swiper, Fancybox, lightGallery, noUiSlider. Взаимодействовал с backend-разработчиками и дизайнерами для корректной интеграции. Использовал AI-инструменты для ускорения разработки и автоматизации рутинных задач.',
  },
  {
    id: 'exp-2',
    role: 'Frontend-разработчик / HTML-верстальщик',
    company: 'ITOBLAKA (ИП Симонян В.Г., itoblaka.by)',
    period: 'Август 2023 — Июнь 2025',
    location: 'Минск, Беларусь',
    stack: 'JavaScript, HTML, CSS, SCSS, BEM, jQuery, Git, Figma',
    description: 'Работал над развитием конструктора сайтов и занимался разработкой коммерческих проектов: интернет-магазины, каталоги, корпоративные сайты. Создавал и развивал функциональность конструктора сайтов и новые UI-модули. Выполнял верстку проектов «с нуля» на HTML5, CSS3, SCSS, BEM, JavaScript, jQuery. Обеспечивал адаптивность, валидность и SEO-дружелюбность верстки. Интегрировал сторонние и собственные скрипты для расширения функциональности. Исправлял баги и повышал стабильность интерфейсов. Взаимодействовал с PHP-разработчиком при интеграции клиентской части. Работал с Git: ветвление, code review, поддержание чистоты репозитория.',
  },
];
