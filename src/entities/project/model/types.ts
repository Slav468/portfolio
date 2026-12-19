export type ProjectCategory = 'web' | 'mobile' | 'design' | 'api' | 'tools';

/** Строка таблицы «Технические характеристики» на странице проекта */
export interface ProjectSpec {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  /** Описание для страницы проекта (под кнопками); абзацы разделены пустой строкой */
  description: string;
  /** Короткое описание для карточки проекта и подзаголовка страницы */
  shortDescription: string;
  stack: string[];
  /** Что сделано на проекте — список на странице проекта */
  features: string[];
  /** Технические характеристики — таблица на странице проекта */
  specs: ProjectSpec[];
  /** Путь к обложке относительно /public */
  image: string;
  /** Ссылка на публичный репозиторий; без неё кнопка GitHub не выводится */
  githubUrl?: string;
  /** Живое демо; без ссылки кнопка «Демо» не выводится */
  demoUrl?: string;
  featured: boolean;
  /** ISO-дата YYYY-MM-DD */
  createdAt: string;
}
