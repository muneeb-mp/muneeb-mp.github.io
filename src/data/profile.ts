import type { SkillGroup, StructureTower, TimelineEntry } from './types.ts';

/**
 * Career start. Experience length is derived from this rather than hardcoded so
 * the site cannot quietly become wrong six months from now.
 */
export const CAREER_START = new Date('2022-10-01T00:00:00Z');

export function experienceLabel(now: Date = new Date()): string {
  const months =
    (now.getUTCFullYear() - CAREER_START.getUTCFullYear()) * 12 +
    (now.getUTCMonth() - CAREER_START.getUTCMonth());
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (rest === 0) return `${years} years`;
  return `${years} years ${rest} month${rest === 1 ? '' : 's'}`;
}

export const HERO = {
  /** Short enough to read in one pass; specific enough to be non-generic. */
  headline: 'I build the systems other systems are built on.',
  standfirst:
    'Full-stack engineer and team lead. I design reusable frontend frameworks that other product teams build on, and serverless data platforms that run in production.',
} as const;

/**
 * The hero's structure: what I built at the bottom, what depends on it on top.
 *
 * Every block is a dependency already sourced in `projects.ts`; do not add one
 * that is not. It holds no counts, because tallies drift and a stale number is
 * the one thing a reader can catch you on. Counts live on the project pages,
 * beside the evidence for each.
 */
export const STRUCTURE: readonly StructureTower[] = [
  {
    slug: 'form-builder-framework',
    courses: [
      [{ label: 'Back-office app' }, { label: 'Customer marketplace' }],
      [{ label: 'Enterprise Distribution Platform', href: '/work/enterprise-distribution-platform/' }],
    ],
    standing: 'Both frontends of the distribution platform render their forms with it.',
    removed:
      'Both frontends lose the new forms. The hand-built path is still there behind a flag, so they have something to fall back to.',
  },
  {
    slug: 'data-listing-framework',
    courses: [
      [{ label: 'List views' }, { label: 'Dashboards' }, { label: 'Board view' }],
      [{ label: 'Another product’s frontend' }],
    ],
    standing: 'Another product imports it for list views, dashboards and a board view.',
    removed: 'That product loses its list views, its dashboards and its board, all at once.',
  },
  {
    slug: 'serverless-lead-platform',
    courses: [[{ label: 'Partner channels' }, { label: 'External CRMs' }]],
    standing: 'A dozen-plus partner channels send leads through it to external CRMs.',
    removed: 'Partners have nowhere to send leads, and no status updates go back to them.',
  },
];

export const APPROACH: readonly {
  title: string;
  body: string;
  drawing: 'config' | 'rules' | 'failure' | 'boundary';
}[] = [
  {
    title: 'Configuration over forks',
    drawing: 'config',
    body: 'When a dozen partners need a dozen behaviours, the answer is a data file each and one code path.',
  },
  {
    title: 'Write rules as data',
    drawing: 'rules',
    body: 'A rule like “lock the address once KYC is done” is data, not code. My form builder and lead platform each have an engine that reads these rules, so most new ones need no new logic.',
  },
  {
    title: 'Make failure legible',
    drawing: 'failure',
    body: 'A job that dies should leave enough behind to tell an operator whether re-running it is safe.',
  },
  {
    title: 'Libraries should not know about your app',
    drawing: 'boundary',
    body: 'A real abstraction compiles with nothing imported from the product it came out of. Props in, callbacks out.',
  },
];

export const SKILLS: readonly SkillGroup[] = [
  {
    label: 'Languages',
    items: ['TypeScript', 'JavaScript (ES2022+)', 'SQL', 'HTML', 'CSS'],
  },
  {
    label: 'Frontend',
    items: [
      'React 19',
      'Next.js (App Router)',
      'Redux Toolkit',
      'TanStack Query',
      'TanStack Table',
      'react-hook-form',
      'MUI',
      'Tailwind CSS',
      'Vite',
      'dnd-kit',
    ],
  },
  {
    label: 'Backend',
    items: [
      'Node.js',
      'NestJS',
      'REST API design',
      'Sequelize',
      'TypeORM',
      'MySQL',
    ],
  },
  {
    label: 'Cloud & infrastructure',
    items: [
      'AWS Lambda',
      'SQS',
      'SNS',
      'S3',
      'ECS',
      'Secrets Manager',
      'AWS CodeBuild',
      'Docker',
    ],
  },
  {
    label: 'Engineering practice',
    items: [
      'OpenTelemetry',
      'Monorepos (pnpm, Turborepo)',
      'Library publishing & semver',
      'CI/CD',
      'Vitest',
      'Technical SEO',
      'Code review & mentoring',
    ],
  },
] as const;

/** Ordered by start date: the homepage draws these as rising steps. */
export const TIMELINE: readonly TimelineEntry[] = [
  {
    period: 'Oct 2022',
    title: 'Joined as a trainee developer',
    body: 'Started in frontend development on React applications.',
  },
  {
    period: 'Aug 2023 — 2024',
    title: 'Leading frontend delivery',
    body: 'Began leading a React project, then built a Next.js design-system library for a client.',
  },
  {
    period: 'Feb 2024 — May 2026',
    title: 'Data listing framework',
    body: 'Sole author of the re-architecture into a package workspace; removed its bundled data layer.',
  },
  {
    period: 'Dec 2024 — present',
    title: 'Serverless lead platform and public web',
    body: 'Top contributor across three serverless repositories; most active contributor on a public Next.js site.',
  },
  {
    period: 'Jan 2026 — May 2026',
    title: 'Multi-app frontend architecture',
    body: 'Designed the switching architecture for four sibling applications sharing one source tree.',
  },
  {
    period: '2026',
    title: 'Form builder framework',
    body: 'Re-architected an inherited renderer, fused to its host, into two independently published libraries.',
  },
  {
    period: 'May 2026 — present',
    title: 'Leading an enterprise distribution platform',
    body: 'Own delivery and technical direction for a multi-tenant platform with a team of three.',
  },
] as const;

export const LEADERSHIP: readonly { title: string; body: string }[] = [
  {
    title: 'Delivery ownership',
    body: 'Lead an enterprise platform with a team of three while contributing to three other projects in parallel, holding the technical direction across all of them.',
  },
  {
    title: 'Release integration',
    body: 'Own the cross-repository release branches on the serverless platform, where nine independently deployed services carry long-lived divergent branches that have to be merged and shipped together.',
  },
  {
    title: 'Raising the floor',
    body: 'Train developers on writing code others can work in, and use code review as the place where architectural decisions get explained rather than just approved.',
  },
  {
    title: 'Decisions on the record',
    body: 'Write scope documents before cross-repository changes and comment non-obvious code as decision records, so the reasoning survives after the context is gone.',
  },
] as const;
