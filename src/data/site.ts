/**
 * Site-level constants. Imported by `astro.config.mjs` as well as by pages, so
 * the production origin is declared exactly once.
 */
export const SITE = {
  url: 'https://muneeb-mp.github.io',
  name: 'Muneeb Phansopkar',
  role: 'Team Lead — Full-Stack Engineering',
  /** Used as the default <title> suffix and in structured data. */
  shortDescription:
    'Full-stack engineer and team lead building reusable platform libraries, serverless systems and production frontend architecture.',
  metaDescription:
    'Muneeb Phansopkar — full-stack engineer and team lead. I build reusable frontend frameworks, serverless data platforms on AWS, and production systems across the frontend and backend boundary.',
  locale: 'en_IN',
  lang: 'en',
  /** Relative to /public. Generated at build time is overkill for one image. */
  ogImage: '/og.png',
} as const;

export const CONTACT = {
  email: 'phansopkarmuneeb@gmail.com',
  location: 'India',
  links: [
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/muneeb-phansopkar-395b2b99',
      handle: 'in/muneeb-phansopkar',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/muneeb-mp',
      handle: '@muneeb-mp',
    },
  ],
} as const;

export const NAV = [
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Approach', href: '/#approach' },
  { label: 'Resume', href: '/resume/' },
  { label: 'Contact', href: '/#contact' },
] as const;
