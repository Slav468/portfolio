export const ROUTES = {
  home: '/',
  about: '/about',
  projects: '/projects',
  certificates: '/certificates',
  contact: '/contact',
  project: (slug: string) => `/projects/${slug}`,
} as const;
