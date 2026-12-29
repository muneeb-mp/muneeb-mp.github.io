import { PROJECTS } from './projects.ts';

/**
 * The project wall, in reading order. Each course adds up to twelve columns, and
 * the joints do not line up from one course to the next.
 *
 * "More work" on a project page follows the same order. Neighbours, including
 * last to first, have different tones, so two blocks never merge into one.
 */
const WALL = [
  { slug: 'form-builder-framework', span: 'lg:col-span-7' },
  { slug: 'enterprise-distribution-platform', span: 'lg:col-span-5' },
  { slug: 'multi-app-frontend', span: 'lg:col-span-5' },
  { slug: 'data-listing-framework', span: 'lg:col-span-7' },
  { slug: 'batch-processing-rearchitecture', span: 'md:col-span-2 lg:col-span-12', wide: true },
  { slug: 'serverless-lead-platform', span: 'md:col-span-2 lg:col-span-6' },
  { slug: 'reconciliation-system', span: 'lg:col-span-3' },
  { slug: 'insurance-web-platform', span: 'lg:col-span-3' },
];

export const wall = WALL.map(({ slug, ...layout }) => {
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) throw new Error(`WALL references unknown project "${slug}".`);
  return { project, ...layout };
});

if (wall.length !== PROJECTS.length) {
  throw new Error('Every project needs a place in WALL, or it is missing from the homepage.');
}
