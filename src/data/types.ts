/**
 * The content model for the whole site.
 *
 * Every page and the printable resume read from these types, so the site and the
 * CV cannot drift apart: there is exactly one source of truth per fact.
 *
 * Deliberate constraint — nothing in this model has a field for a metric that
 * cannot be derived from source code or personally attested. There is no
 * `percentage`, no `usersServed`, no `uptime`. Claims live in prose and are
 * reviewed by hand.
 */

/** Where a claim comes from, so it can be defended in an interview. */
export type EvidenceKind =
  | 'source' // read directly from committed code or config
  | 'history' // derived from git history (authorship, dates, commit counts)
  | 'attested'; // stated by Muneeb; not independently verifiable from the repos

export interface Evidence {
  readonly kind: EvidenceKind;
  readonly note: string;
}

export type ProjectTier = 'flagship' | 'substantial' | 'supporting';

export type Discipline =
  | 'Frontend architecture'
  | 'Backend'
  | 'Serverless'
  | 'Platform library'
  | 'Cloud & infrastructure'
  | 'Technical leadership';

/** A single "here is the interesting bit" block on a project detail page. */
export interface EngineeringNote {
  readonly title: string;
  /** Plain prose. Mechanism, not adjectives. */
  readonly body: string;
  /** Optional short code/config fragment that makes the point concrete. */
  readonly snippet?: {
    readonly lang: string;
    readonly code: string;
    readonly caption?: string;
  };
}

export interface ArchitectureNode {
  readonly id: string;
  readonly label: string;
  readonly sublabel?: string;
  /** Column in the flow diagram, left to right. */
  readonly column: number;
  readonly kind: 'entry' | 'compute' | 'queue' | 'store' | 'external' | 'output';
}

export interface ArchitectureEdge {
  readonly from: string;
  readonly to: string;
  readonly label?: string;
}

export interface ArchitectureDiagram {
  readonly caption: string;
  readonly nodes: readonly ArchitectureNode[];
  readonly edges: readonly ArchitectureEdge[];
}

/** Block colour. `load` is reserved for the three foundations in the hero. */
export type Tone = 'load' | 'rest' | 'sky' | 'ink';

export interface Project {
  readonly slug: string;
  readonly tone: Tone;
  /** Generic, non-identifying name. Never a client or product brand. */
  readonly title: string;
  /** One line, shown on cards. */
  readonly summary: string;
  /** Two or three scannable takeaways for the card. Recruiters read these. */
  readonly highlights: readonly string[];
  readonly tier: ProjectTier;
  readonly disciplines: readonly Discipline[];
  readonly period: string;
  /** Shown on the card; keep to six or fewer. */
  readonly stack: readonly string[];
  /** Full technology list for the detail page. */
  readonly fullStack: readonly string[];

  /** The situation before the work. */
  readonly problem: string;
  /** What the system does and how it is put together. */
  readonly architecture: string;
  /** Scoped strictly to what Muneeb personally did. */
  readonly contribution: string;
  /** Outcome, only where it can be stated without inventing numbers. */
  readonly outcome?: string;

  readonly notes: readonly EngineeringNote[];
  readonly diagram?: ArchitectureDiagram;
  readonly evidence: readonly Evidence[];
  /** Stated plainly on the page where the work has known limits. */
  readonly caveat?: string;
}

/** One block resting on a foundation in the hero. */
export interface StructureBlock {
  readonly label: string;
  readonly href?: string;
}

export interface StructureTower {
  /** The project at the bottom, holding the rest up. */
  readonly slug: string;
  /** Rows of blocks above it, lowest first. */
  readonly courses: readonly (readonly StructureBlock[])[];
  /** Caption while it stands, and after the foundation is taken away. */
  readonly standing: string;
  readonly removed: string;
}

export interface TimelineEntry {
  readonly period: string;
  readonly title: string;
  readonly body: string;
}

export interface SkillGroup {
  readonly label: string;
  readonly items: readonly string[];
}

export interface ResumeBullet {
  readonly text: string;
}

/**
 * A workstream inside a single employer, NOT a separate job.
 *
 * An earlier version listed these as six roles, two of which ran to "Present".
 * An applicant tracking system parses that as two concurrent current jobs, and a
 * human reads overlapping dates at one unnamed employer as title inflation.
 * They are now nested under one employment block with an explicit title
 * progression, which is what actually happened.
 */
export interface ResumeWorkstream {
  readonly period: string;
  readonly title: string;
  readonly bullets: readonly ResumeBullet[];
}

export interface ResumeEmployment {
  readonly period: string;
  readonly employer: string;
  /** e.g. "Trainee → Junior Developer → Team Lead". */
  readonly progression: string;
  readonly workstreams: readonly ResumeWorkstream[];
}
