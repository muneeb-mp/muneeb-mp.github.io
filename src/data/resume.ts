import type { ResumeEmployment } from './types.ts';
import { PROJECTS } from './projects.ts';

/**
 * The resume is generated from the same content as the site. Bullets are written
 * for a CV's density rather than reusing site prose verbatim, but every claim
 * here has a counterpart in `projects.ts` — if a claim is edited there and not
 * here, the mismatch is a one-file review, not an archaeology exercise.
 *
 * The employer is intentionally unnamed, matching the rest of the site.
 */

export const RESUME_SUMMARY =
  'Full-stack engineer and team lead with over four years building production systems across the frontend and backend boundary. I design reusable frontend frameworks adopted across multiple products, serverless data platforms on AWS, and the architecture migrations that make both maintainable. Currently leading delivery on an enterprise platform while contributing to three others.';

export const EMPLOYMENT: readonly ResumeEmployment[] = [
  {
    period: 'Oct 2022 — Present',
    employer: 'Enterprise software company · India',
    progression: 'Trainee → Junior Developer → Frontend Lead → Team Lead',
    workstreams: [
      {
        period: 'May 2026 — Present',
        title: 'Team Lead — Full-Stack Engineering',
        bullets: [
          {
            text: 'Lead delivery and technical direction for a multi-tenant insurance distribution platform with a team of three, spanning a metadata-driven backend and two React applications.',
          },
          {
            text: 'Integrated an internally published form framework into both product frontends — private-registry wiring, provider and renderer mount points, a shared form instance for save-draft, and a step-controlled wizard — against a platform model holding published and unpublished copies of each form so authors can edit without affecting live traffic.',
          },
          {
            text: 'Rolled the migration out progressively behind a server-side flag with the previous hand-built form path retained, allowing product-by-product cutover and rollback by configuration rather than deployment.',
          },
          {
            text: 'Took ownership of the customer-facing application’s deployment pipeline, replacing a manual release process.',
          },
        ],
      },
      {
        period: 'Dec 2024 — Present',
        title: 'Serverless platform and internal frameworks',
        bullets: [
          {
            text: 'Top contributor across three serverless repositories comprising nine deployed AWS Lambda services covering encrypted partner ingestion, queue fan-out, internal assignment and status reverse-feed.',
          },
          {
            text: 'Drove a fifteen-month migration from cloud-native logging to OpenTelemetry across nine independently deployed services, including trace propagation that survives queue hops and correct provider registration under a managed instrumentation layer.',
          },
          {
            text: 'Introduced per-record queue isolation after a production incident, replacing whole-batch failure with precise per-message reporting, error classification and dead-letter routing with attempt history.',
          },
          {
            text: 'Migrated repeated hard-coded partner behaviour into configuration loaded at runtime, keeping more than a dozen partner channels on a single codebase.',
          },
          {
            text: 'Moved a batch service from an always-on polling container with a two-replica floor to event-triggered task execution, eliminating a fixed 2,880 poll cycles per day (a 60-second timer across two replicas), nearly all of which found no work, and removing 1,665 lines of service scaffolding.',
          },
          {
            text: 'Sole author of an integration reconciliation system that detects silently broken partner feeds daily, achieving exactly-once execution across replicas without a distributed lock by claiming runs against a deterministic unique key.',
          },
          {
            text: 'Most active contributor on a public Next.js content site, focused on structured data, metadata correctness and a CMS-owned sitemap pipeline.',
          },
        ],
      },
      {
        period: 'Feb 2024 — 2026',
        title: 'Frontend framework engineering',
        bullets: [
          {
            text: 'Re-architected an inherited form renderer that reached into its host application in over two hundred places across dozens of modules into two independently published React libraries with zero host imports.',
          },
          {
            text: 'Designed a render-prop contract that lets the drag-and-drop authoring surface mount the real runtime rather than maintaining a parallel preview renderer, eliminating an entire class of drift.',
          },
          {
            text: 'Carried the inherited rule-evaluation engine through the extraction unchanged — 94 modified lines in ~1,300, no import changes — so the highest-risk component was not rewritten while everything around it was decoupled.',
          },
          {
            text: 'Sole author of the re-architecture of a long-lived data listing library into a package workspace; removed its bundled data layer so consumers own fetching, and introduced a render registry making column definitions serialisable and server-deliverable.',
          },
          {
            text: 'Published all 33 releases of the form framework and own the publish pipeline for the listing workspace. Consumption verified in two production frontends and, by my own count, in five to six products overall.',
          },
        ],
      },
      {
        period: 'Jan 2026 — May 2026',
        title: 'Frontend architecture, education platform',
        bullets: [
          {
            text: 'Authored the application-switching architecture for four sibling applications in one source tree: four base-path builds, runtime route-tree rebuild, and forced remount on switch.',
          },
          {
            text: 'Made switching a security boundary rather than a navigation event, exchanging the session for a destination-scoped token and evicting tenant-scoped caches in a dedicated handoff route to remove a race present in the previous implementation.',
          },
          {
            text: 'Rolled out a density-based design system across the application and the shared listing library, expressing spacing, typography and control sizing as user-selectable token scales.',
          },
        ],
      },
      {
        period: 'Oct 2022 — 2024',
        title: 'Frontend development, then leading it',
        bullets: [
          {
            text: 'Started in frontend development on React applications, working across the codebases that later became the products I would lead.',
          },
          {
            text: 'Began leading a React frontend project in Aug 2023, taking responsibility for technical direction and code review.',
          },
          {
            text: 'Built a design-system component library on Next.js for an external client — the first work where the deliverable was infrastructure other developers built on rather than end-user screens.',
          },
          {
            text: 'Trained developers on writing maintainable code, using review as the place architectural decisions are explained rather than merely approved.',
          },
        ],
      },
    ],
  },
] as const;

/** Projects worth naming on a one-to-two page CV. */
export const RESUME_PROJECT_SLUGS = [
  'form-builder-framework',
  'data-listing-framework',
  'serverless-lead-platform',
  'reconciliation-system',
] as const;

export const RESUME_PROJECTS = RESUME_PROJECT_SLUGS.map((slug) => {
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    throw new Error(
      `Resume references project "${slug}", which no longer exists in projects.ts. ` +
        'Update RESUME_PROJECT_SLUGS so the CV and the site cannot disagree.',
    );
  }
  return project;
});

export const EDUCATION = {
  degree: 'Bachelor of Engineering, Computer Engineering',
} as const;
