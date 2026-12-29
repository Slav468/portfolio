export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  /** Стек одной строкой через запятую */
  stack: string;
  description: string;
}

export interface EducationItem {
  id: string;
  course: string;
  year: number;
  /** Файл сертификата в /public — если указан, карточка курса открывает его в новой вкладке */
  certificate?: string;
}

export interface Certificate {
  id: string;
  course: string;
  /** Организация: Udemy, RS School, GeekBrains */
  org: string;
  year: number;
  /** Оригинал в /public/certificates; миниатюра .webp с тем же именем — в thumbs/ */
  file: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface CvLink {
  href: string;
  label: string;
}

export interface ProfileStat {
  number: string;
  label: string;
  description?: string;
}

export type ContactIconName = 'phone' | 'mail';

export interface ContactItem {
  label: string;
  value: string;
  href: string;
  icon: ContactIconName;
}

export type SocialIconName = 'telegram' | 'linkedin' | 'github' | 'vk' | 'instagram' | 'facebook' | 'hh';

export interface SocialLink {
  name: string;
  href: string;
  icon: SocialIconName;
}

/** Развёрнутый блок «Обо мне»: абзацы и списки отдельно — для вёрстки хиро-карточки */
export interface ProfileAbout {
  /** Абзацы-лид */
  lead: string[];
  /** Список «Мои инструменты» */
  tools: string[];
  /** Список «Что важно для меня» */
  values: string[];
}

export interface Profile {
  fullName: string;
  /** Имя и фамилия — для заголовков, футера, метаданных */
  shortName: string;
  role: string;
  location: string;
  /** Фото в /public — для хиро-карточки на «Обо мне» */
  photo?: string;
  /** Краткое представление (страница «Контакты») */
  summary: string;
  /** Развёрнутый блок «Обо мне» */
  about: ProfileAbout;
}
