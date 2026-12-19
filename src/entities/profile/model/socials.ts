import type { SocialLink } from './types';

// Соцсеть без ссылки на профиль в список не входит: карточка «Соцсети»
// выводит только реальные контакты
export const socials: SocialLink[] = [
  {
    name: 'Telegram',
    href: 'https://t.me/dzedbaraded4021',
    icon: 'telegram',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sergey-scoromnik-7b1882224/',
    icon: 'linkedin',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/Slav468',
    icon: 'github',
  },
  {
    name: 'VK',
    href: 'https://vk.com/sergeyslav',
    icon: 'vk',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/sergeyskoromnik',
    icon: 'instagram',
  },
];
