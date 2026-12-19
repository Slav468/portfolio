export type ProjectCategory = 'web' | 'mobile' | 'design' | 'api' | 'tools';

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  description: string;
  shortDescription: string;
  stack: string[];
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
