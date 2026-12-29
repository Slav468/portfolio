import type { EducationItem } from './types';

// От свежих к старым — как в резюме. certificate — файл документа в /public:
// клик по карточке курса открывает сертификат в новой вкладке.
export const education: EducationItem[] = [
  {
    id: 'edu-2',
    course: 'Udemy — Полный курс по современному TypeScript',
    year: 2025,
    certificate: '/certificates/typescript-2025.jpg',
  },
  {
    id: 'edu-3',
    course: 'Udemy — Полный курс по JavaScript + React (с нуля до результата)',
    year: 2025,
    certificate: '/certificates/js-react-2025.jpg',
  },
  {
    id: 'edu-5',
    course: 'Udemy — Практический JavaScript (Продвинутый уровень)',
    year: 2023,
    certificate: '/certificates/js-practical-2023.jpg',
  },
  {
    id: 'edu-9',
    course: 'GeekBrains — HTML&CSS. Advanced level',
    year: 2023,
    certificate: '/certificates/htmlcss-geekbrains-2023.jpg',
  },
  {
    id: 'edu-4',
    course: 'RSSchool — JavaScript/Front-end. Pre-school',
    year: 2023,
    certificate: '/certificates/rsschool-2023.jpg',
  },
  {
    id: 'edu-6',
    course: 'Udemy — Современный JavaScript с нуля на реальных проектах',
    year: 2022,
    certificate: '/certificates/js-vue-2022.jpg',
  },
  {
    id: 'edu-7',
    course: 'Udemy — JavaScript: Полный Курс по JavaScript (Включает 80 Задач)',
    year: 2022,
    certificate: '/certificates/js-80tasks-2022.jpg',
  },
  {
    id: 'edu-8',
    course: 'Udemy — Web-разработчик 2021',
    year: 2021,
    certificate: '/certificates/web-2021.jpg',
  },
  {
    id: 'edu-1',
    course: 'ЧИУП — Высшее образование',
    year: 2011,
  },
];
