import type { SocialLink } from './types';

// Соцсеть без ссылки на профиль в список не входит: карточка «Соцсети»
// выводит только реальные контакты
export const socials: SocialLink[] = [
  {
    name: 'Telegram',
    href: 'https://t.me/dzedbaradzed40',
    icon: 'telegram',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sergey-skoromnik-7b1882224/',
    icon: 'linkedin',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/Slav468',
    icon: 'github',
  },
  {
    name: 'hh.ru',
    href: 'https://hh.ru/resume/566555b9ff09933cb10039ed1f415358735247',
    icon: 'hh',
  },
  {
    name: 'VK',
    href: 'https://vk.ru/sergeyslav',
    icon: 'vk',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/sergeyskoromnik',
    icon: 'instagram',
  },
];
