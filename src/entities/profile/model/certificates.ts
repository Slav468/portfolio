import type { Certificate } from './types';

// От свежих к старым — как образование. Миниатюра для сетки лежит в
// public/certificates/thumbs/<имя>.webp и подставляется в picture на странице.
export const certificates: Certificate[] = [
  {
    id: 'cert-ts',
    course: 'Полный курс по современному TypeScript',
    org: 'Udemy',
    year: 2025,
    file: '/certificates/typescript-2025.jpg',
  },
  {
    id: 'cert-js-react',
    course: 'Полный курс по JavaScript + React (с нуля до результата)',
    org: 'Udemy',
    year: 2025,
    file: '/certificates/js-react-2025.jpg',
  },
  {
    id: 'cert-js-practical',
    course: 'Практический JavaScript (Продвинутый уровень)',
    org: 'Udemy',
    year: 2023,
    file: '/certificates/js-practical-2023.jpg',
  },
  {
    id: 'cert-htmlcss',
    course: 'HTML&CSS. Advanced level',
    org: 'GeekBrains',
    year: 2023,
    file: '/certificates/htmlcss-geekbrains-2023.jpg',
  },
  {
    id: 'cert-rsschool',
    course: 'JavaScript/Front-end. Pre-school (JS/FE Pre-School 2022Q4)',
    org: 'RS School',
    year: 2023,
    file: '/certificates/rsschool-2023.jpg',
  },
  {
    id: 'cert-js-80',
    course: 'Полный курс по JavaScript (включает 80 задач)',
    org: 'Udemy',
    year: 2022,
    file: '/certificates/js-80tasks-2022.jpg',
  },
  {
    id: 'cert-js-vue',
    course: 'Современный JavaScript + Vue с нуля на реальных проектах',
    org: 'Udemy',
    year: 2022,
    file: '/certificates/js-vue-2022.jpg',
  },
  {
    id: 'cert-web',
    course: 'Web-разработчик 2021',
    org: 'Udemy',
    year: 2021,
    file: '/certificates/web-2021.jpg',
  },
];
