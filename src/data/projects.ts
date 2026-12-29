import type { Project } from './types.ts';

/**
 * PRIVACY CONTRACT FOR THIS FILE
 *
 * Everything here is derived from private work repositories. Before adding a
 * line, it must survive all of these:
 *
 *   1. No client, employer, partner, bank, insurer or vendor names.
 *   2. No internal URLs, hostnames, registry hosts, queue names, account ids,
 *      table names, ticket ids or repository names.
 *   3. No credentials, keys or tokens — not even redacted shapes of them.
 *   4. No metric that was not either computed from committed code or personally
 *      attested. No invented percentages, costs, user counts or uptime.
 *   5. Domain, architecture, technique and reasoning are fair game. That is the
 *      part worth reading anyway.
 *
 * Where a project has known limitations, they are stated in `caveat` rather than
 * omitted — a portfolio that only lists wins reads as marketing.
 */

export const PROJECTS: readonly Project[] = [
  // ───────────────────────────── FLAGSHIP ─────────────────────────────
  {
    slug: 'form-builder-framework',
    tone: 'load',
    title: 'Form Builder Framework',
    summary:
      'A JSON-driven form runtime and a drag-and-drop authoring surface, extracted from a host application into two published React libraries.',
    highlights: [
      '33 releases published; zero type-checking suppressions across 218 files',
      'Authoring canvas mounts the real runtime — no second renderer to drift',
      'Verified in two production frontends, rolled out behind a feature flag',
    ],
    tier: 'flagship',
    disciplines: ['Platform library', 'Frontend architecture'],
    period: '2026',
    stack: ['React 19', 'TypeScript', 'react-hook-form', 'MUI', 'dnd-kit', 'Vite'],
    fullStack: [
      'React 19',
      'TypeScript',
      'react-hook-form',
      'MUI 7',
      'dnd-kit',
      'TipTap',
      'Vite (library mode)',
      'Vitest',
      'pnpm workspaces',
    ],

    problem:
      'The organisation had a form renderer that worked, but it only worked in one place. It reached into its host application in over two hundred places across dozens of modules, read the host’s store directly from render components, and re-declared the same field schema in nine separate private interfaces. Any product that wanted dynamic forms had to take the whole host application with it, and the authoring tool maintained a second, parallel copy of the renderer that drifted from the real one. That codebase was started by a colleague in 2025; I inherited it.',

    architecture:
      'Two packages built around a three-document JSON contract: a layout tree describing structure, a flat field array, and a rules document, joined by id at render time. The runtime package turns that JSON into a live form; the authoring package is a drag-and-drop surface that emits the identical JSON. The dependency runs one way — the builder depends on the runtime, never the reverse — and the runtime owns the schema types the builder re-exports. Neither package imports anything from any product.',

    contribution:
      'I re-architected the inherited renderer into the two published packages, designed the decoupling seams and the render-prop contract that lets the authoring surface reuse the runtime, and published every release. The earlier prototype was another engineer’s work; the extraction, the package architecture, the decoupling seams and the release process are mine. The rules engine I deliberately did not touch — it came across almost unchanged, ninety-four modified lines in roughly thirteen hundred — because decoupling and rewriting the riskiest component at the same time is how a migration fails.',

    outcome:
      'Consumption is verifiable in two production frontends from their dependency manifests and lockfiles. By my own count it is now in five to six products and is the default starting point for new work — that wider number is my knowledge of the organisation, not something I can show you in a repository. In one platform it went into two separate frontends behind a server-side feature flag, so the legacy path stayed available while the new renderer proved itself in production.',

    notes: [
      {
        title: 'The authoring canvas mounts the real renderer',
        body: 'The obvious way to build a form designer is to write a second renderer that draws the preview. That second renderer then drifts from the real one, and every field type has to be built twice. Instead, the runtime exposes a context of optional render-props — wrap a child, inject a drop zone before or after it, render an empty container, attach a property panel — and eight of its layout components call into it. The authoring canvas supplies those callbacks and dispatches through the runtime’s own field resolver. What you drag is literally what ships.',
        snippet: {
          lang: 'ts',
          caption: 'The seam: optional callbacks the runtime ignores unless an editor supplies them.',
          code: `interface BuilderCallbacks {
  renderChild?: (node: Node, defaultEl: ReactNode) => ReactNode;
  renderSlotBefore?: (node: Node) => ReactNode;
  renderSlotAfter?: (node: Node) => ReactNode;
  renderEmptyZone?: (containerId: string) => ReactNode;
  renderPanel?: (node: Node) => ReactNode;
}`,
        },
      },
      {
        title: 'Why the canvas throws away the element it is handed',
        body: 'The subtle part of that seam is that renderChild deliberately discards the element the runtime passes it and re-renders the node through the canvas instead. It has to: each container needs to mount a fresh context scoped to its own id. Passing the runtime’s element straight through would leak the parent container’s scope down the tree, and every drop into a nested container would silently target the wrong parent. That behaviour is load-bearing, so it is written down next to the code rather than left to be rediscovered.',
      },
      {
        title: 'How the rules engine resolves chained dependent fields',
        body: 'This is the component I carried across untouched during the extraction, and it is worth explaining because it is the reason that was the right call. Consider three chained dropdowns where each one’s options depend on the answer above it. When the first changes, the form library has not cleared the downstream values yet, so a single evaluation pass sees stale answers and decides a field should stay visible when it should not. The engine instead tracks a set of names to be treated as empty and re-evaluates until nothing changes. Because that set only ever grows, it terminates. The payoff is not cosmetic: knowing which fields are already doomed lets it drop their option-fetch requests before they are issued rather than firing network calls for fields about to disappear.',
      },
      {
        title: 'Hidden fields are unregistered, not blanked',
        body: 'When a rule hides a field, setting its value to an empty string leaves the key in the submitted payload, and the server receives a field the user never filled in. Unregistering it removes the key from the submission snapshot entirely. That is handled in both directions — when a rule fires and when it stops applying — with a test for each, because the second direction is the one that gets forgotten.',
      },
      {
        title: 'Undo/redo that is three array references',
        body: 'History is a snapshot of the three document arrays. That is only cheap and only correct because every reducer branch is immutable, which means a snapshot is three pointers rather than a deep clone, and detecting a no-op is a reference comparison. It is a small design, and it works because of a property that was already true of the reducer rather than one bolted on afterwards.',
      },
      {
        title: 'Virtualisation that cooperates with the component library',
        body: 'Long option lists needed virtualising without breaking the underlying autocomplete’s keyboard navigation, which computes highlight positions from DOM offsets. Rows are positioned absolutely as direct children of the list element so each row’s offset is exactly its index times the row height — the arrow-key maths keeps working untouched. Separately, the render cap applies to the filtered array rather than the DOM, because the component does linear work over that array on every render whether or not the list is virtualised.',
      },
    ],

    diagram: {
      caption: 'One JSON contract, authored by one package and executed by the other.',
      nodes: [
        { id: 'builder', label: 'Authoring package', sublabel: 'drag & drop canvas', column: 0, kind: 'entry' },
        { id: 'json', label: 'Form document', sublabel: 'layout · fields · rules', column: 1, kind: 'store' },
        { id: 'runtime', label: 'Runtime package', sublabel: 'JSON → live form', column: 2, kind: 'compute' },
        { id: 'rules', label: 'Rules engine', sublabel: 'fixed-point cascade', column: 2, kind: 'compute' },
        { id: 'app', label: 'Product frontends', sublabel: 'two verified consumers', column: 3, kind: 'output' },
      ],
      edges: [
        { from: 'builder', to: 'json', label: 'emits' },
        { from: 'json', to: 'runtime', label: 'renders' },
        { from: 'runtime', to: 'rules', label: 'evaluates' },
        { from: 'runtime', to: 'app', label: 'mounted by' },
        { from: 'builder', to: 'runtime', label: 'mounts for preview' },
      ],
    },

    evidence: [
      { kind: 'history', note: 'Roughly 60% of commits overall; the large majority of the re-architecture branch; sole publisher of every release.' },
      { kind: 'source', note: 'Coupling counts and the duplicate schema declarations were measured against the preserved previous version.' },
      { kind: 'source', note: 'Consumption verified from two product frontends’ dependency manifests and lockfiles.' },
      { kind: 'attested', note: 'Adoption across five to six products.' },
    ],

    caveat:
      'Type-checking suppressions are zero across 218 files, but tree traversal is still loosely typed — eleven near-identical walkers whose correct types live in comments rather than in code. Tests cover the engine well and the interaction surfaces barely at all, and there is a packaging defect I found and have not yet fixed: deep imports of the component library are not externalised, so consumers ship it twice.',
  },

  {
    slug: 'data-listing-framework',
    tone: 'load',
    title: 'Data Listing Framework',
    summary:
      'A listing and filtering system rebuilt from a single tangled library into a package workspace, with column configuration a server can deliver.',
    highlights: [
      'Sole author of the re-architecture; only contributor across its full history',
      'Column definitions a server can deliver — no functions on the wire',
      'Load-bearing in another product: 48 import sites',
    ],
    tier: 'flagship',
    disciplines: ['Platform library', 'Frontend architecture'],
    period: 'Feb 2024 — May 2026',
    stack: ['React 19', 'TypeScript', 'TanStack Table', 'MUI', 'Turborepo', 'tsup'],
    fullStack: [
      'React 19',
      'TypeScript',
      'TanStack Table v8',
      'MUI',
      'Emotion',
      'dnd-kit',
      'pnpm workspaces',
      'Turborepo',
      'tsup',
      'Vitest',
    ],

    problem:
      'The listing library had been growing for two and a half years. Its main branch had been dead since early 2024, feature branches had been cut from other feature branches, versions were hand-bumped at publish time, and it shipped its own HTTP client and data-fetching layer — so adopting the table meant adopting its opinions about your network stack. Table state was a single object with twenty-six fields, passed down through every layer.',

    architecture:
      'A package workspace splitting the system along the lines consumers actually care about: a core state and type layer, the grid itself, a filter subsystem, a settings document for per-view column and sort preferences, a drag-and-drop layer and a card view. The grid wraps a headless table library in a controlled-state seam — every state slice lives in one provider and is fed back explicitly — and the data layer was removed entirely, so data arrives as props and changes leave as callbacks.',

    contribution:
      'I am the only contributor spanning the library’s full history and the sole author of the re-architecture into the workspace. That included removing the bundled data layer, designing the render registry that makes column definitions serialisable, and folding three packages back together once it was clear they had no independent consumer.',

    outcome:
      'A fork of the library is load-bearing in another product’s frontend, imported across dozens of modules for list views, dashboards, a board view and the entity engine driving them. The filter and saved-view feature work inside it was largely my teammates’; the workspace, the core state layer, the grid and the re-architecture that hold it together are mine.',

    notes: [
      {
        title: 'Column definitions a server can send',
        body: 'Column definitions normally contain functions — a cell renderer is a function — and functions do not survive a network hop. Every column’s renderer is instead resolved through a string-keyed registry: the definition carries a name, and the provider is handed a map from names to components. That single indirection is what makes it possible for column configuration to live in a database and be delivered per user, per tenant or per saved view, which is the actual requirement behind most "configurable table" asks.',
        snippet: {
          lang: 'ts',
          caption: 'A column definition with no functions in it.',
          code: `{
  id: "status",
  header: "Status",
  meta: { type: "custom", propName: "renderStatus" }
}`,
        },
      },
      {
        title: 'A resizing bug with three causes, none in the resize handle',
        body: 'Column resizing did not work, and the natural instinct is to debug the drag handler. The handler was fine. The sizing state slice had been left out of the controlled-state object, so the table library’s internal sizing was overwritten on every render. The table also used a layout where widths are zero-sum, so one column growing forced another to shrink, and that layout mode broke sticky borders as a side effect — fixed by letting the table size to its content inside a scroll container. Finally, a malformed CSS transition shorthand was animating width during the drag itself. Three unrelated faults presenting as one symptom, which is the normal shape of a bug that has survived a long time.',
      },
      {
        title: 'The filter model is the request payload',
        body: 'Filters are not translated into an API shape at request time — the filter state is the shape the API receives. Operators come from the server per data type, and the input widget is chosen from the data type and the operator together, so a date filter renders a picker for absolute comparisons and a plain text input for relative ones. Keeping one representation removes the class of bug where the UI and the query disagree about what a filter means.',
      },
      {
        title: 'Saved views that belong to people',
        body: 'Saved filters are only useful if they can be shared, and sharing means ownership. Views carry flags for whether they are shared, editable and owned by the current user, with two dependent checkboxes — a view cannot be team-editable without first being team-shared — and a deployment switch to disable sharing entirely. Deletes are soft, through the update endpoint. The client also re-attaches the operator option lists the API does not return, because a saved view that loads without its operators is a view you cannot edit.',
      },
      {
        title: 'Un-splitting packages',
        body: 'The first pass of the re-architecture created ten packages. Three of them — search, tabs and a topbar — had no consumer that did not also use the grid. Two commits later they were folded back in, for a net reduction of several hundred lines. Splitting a monolith is not automatically progress; a package boundary that nobody crosses is just a longer import path.',
      },
    ],

    diagram: {
      caption: 'Packages split by what consumers adopt independently — after correcting an over-split.',
      nodes: [
        { id: 'core', label: 'Core', sublabel: 'state · types · registry', column: 0, kind: 'store' },
        { id: 'dnd', label: 'Drag & drop', sublabel: 'reorder primitives', column: 1, kind: 'compute' },
        { id: 'table', label: 'Grid', sublabel: 'headless table wrapper', column: 1, kind: 'compute' },
        { id: 'filter', label: 'Filter', sublabel: 'DSL · saved views', column: 1, kind: 'compute' },
        { id: 'settings', label: 'Settings', sublabel: 'columns · sort · tabs', column: 1, kind: 'compute' },
        { id: 'host', label: 'Consuming app', sublabel: 'owns all fetching', column: 2, kind: 'output' },
      ],
      edges: [
        { from: 'core', to: 'table' },
        { from: 'core', to: 'filter' },
        { from: 'core', to: 'settings' },
        { from: 'dnd', to: 'table' },
        { from: 'table', to: 'host', label: 'props in, callbacks out' },
        { from: 'filter', to: 'host', label: 'filter state = payload' },
      ],
    },

    evidence: [
      { kind: 'history', note: 'Only author spanning Feb 2024 to May 2026; sole author of every re-architecture commit; around a quarter of all commits overall.' },
      { kind: 'source', note: 'The previous version is preserved in-repo, so before-and-after is directly comparable.' },
      { kind: 'source', note: 'A fork of the library — history discarded, version frozen — is consumed by another product as a git dependency; verified from its manifest and 48 import sites. There is no evidence of a second product consuming the published package as a versioned dependency.' },
    ],

    caveat:
      'The notes above describe the system, not sole authorship: this is a team library and the filter and saved-view feature work was largely my colleagues’. The grid is the most production-ready package; the core layer still carries product-specific constants that need lifting out before it could be published standalone, and the board view is early — it does not yet share the grid’s state layer. The filter and settings packages are large and were battle-tested in the previous architecture, but they are not yet exercised by the playground or by tests in the new one — that verification is the next piece of work, not a finished claim.',
  },

  {
    slug: 'serverless-lead-platform',
    tone: 'load',
    title: 'Serverless Lead Processing Platform',
    summary:
      'Nine Lambda services ingesting encrypted partner data, fanning out over queues, and feeding status back — with a dozen-plus partner channels sharing one codebase.',
    highlights: [
      'Nine production Lambda services, top contributor on all three repos',
      'A dozen-plus partner channels on one codebase via configuration',
      'OpenTelemetry migration with traces that survive queue hops',
    ],
    tier: 'flagship',
    disciplines: ['Serverless', 'Backend', 'Cloud & infrastructure'],
    period: 'Dec 2024 — present',
    stack: ['AWS Lambda', 'Node.js', 'SQS', 'MySQL', 'OpenTelemetry'],
    fullStack: [
      'AWS Lambda (Node 22, ESM)',
      'SQS',
      'MySQL',
      'Sequelize',
      'Secrets Manager',
      'CodeBuild',
      'OpenTelemetry',
    ],

    problem:
      'More than a dozen partner channels each send lead data in a different shape, with different field sets, different encryption schemes and different expectations about the response. The naive solution — a service per partner — multiplies every future change by the number of partners. The platform also has to push status back to those partners, respecting rate limits that each of them defines differently.',

    architecture:
      'Partners post encrypted payloads to an ingestion function, which decrypts, validates and stages them, then fans out over queues to an internal assignment function and onward to external CRM integration functions, while a separate function pushes status changes back to the originating partner. The nine deployable functions share three codebases rather than nine, each function carrying its own entry point and build specification.',

    contribution:
      'I am the top contributor across all three repositories. My work concentrates on the platform concerns rather than individual partner features: the observability migration, a global request-context mechanism, per-record queue isolation after a production incident, deferred-queue and dead-letter handling, caching in the decryption layer, a rules engine for partner-specific conditions, the Node runtime upgrade, and a recurring pattern of turning hard-coded partner behaviour into configuration.',

    notes: [
      {
        title: 'Partner behaviour is data, not code',
        body: 'Field masters, hierarchy trees, value mappings, response shapes, detection rules and even which encryption scheme to use live as configuration files organised by partner and channel, loaded by dynamic import keyed on the incoming request’s headers. Adding a partner is adding a directory. This is the single decision that keeps every channel on one codebase, and a lot of my work has been migrating things that were once branching logic into that structure.',
      },
      {
        title: 'One shape for every rule',
        body: 'Conditions such as “lock the address once KYC is done” are written as data and read by a small engine. My first version gave each kind of rule its own settings (mandatory, editable, disallowed and so on), so a new kind of rule meant changing the engine. The second version has one shape for all of them: a condition, a result for true, a result for false, and an optional default. The result can be any value, including one taken from the request. If a rule cannot be evaluated, the default is used instead of failing the request. Some older rules still run on the first version.',
        snippet: {
          lang: 'js',
          code: `{
  rule: { field: 'kyc_done', op: 'in', value: ['yes'] },
  output: {
    true: { isEditable: 0 },
    false: { isEditable: 1 },
  },
}`,
          caption: 'A rule in the second version, with names simplified: lock the address once KYC is done.',
        },
      },
      {
        title: 'One poisoned record used to fail the whole batch',
        body: 'A queue consumer that throws fails its entire batch, so every message in it is retried — including the ones that had already succeeded. After a production incident, records are now isolated individually and the function reports precisely which ones failed, so only those return to the queue. Failures are classified by kind — timeout, network, authentication, validation, client error, server error — and carry an attempt history, so a record arriving at a dead-letter queue arrives with the story of how it got there.',
      },
      {
        title: 'Traces that survive a queue hop',
        body: 'The hard part of migrating nine services to OpenTelemetry was not instrumenting them; it was that the managed layer already registers the telemetry providers, and registering them a second time in application code threw on every cold start. The instrumentation file is deliberately reduced to one log-correlation instrumentation and nothing else, with the reason recorded in a comment. Trace identifiers are also stamped onto messages before they are written to dead-letter and deferred queues, so a failure investigated hours later still links back to the request that caused it.',
      },
      {
        title: 'Keeping the database off the critical path',
        body: 'Writing logs to the database during a request makes the partner wait for them. Those writes were moved off the synchronous path entirely: they go to a queue consumed by a dedicated writer. The partner-facing request does not wait for the platform to finish writing down what it did.',
      },
      {
        title: 'Caching the expensive part of decryption',
        body: 'Partners use different encryption schemes, and some of that work is expensive enough to block the event loop. The decryption layer caches key material, caches which implementation strategy applies per partner, bounds its result cache with a fixed eviction policy, and can move the slowest asymmetric work onto worker threads. Keys come from a secrets service with tiered cache lifetimes rather than from configuration.',
      },
    ],

    diagram: {
      caption: 'Ingestion, fan-out and reverse feed. Per-partner behaviour is loaded as configuration.',
      nodes: [
        { id: 'partner', label: 'Partner channels', sublabel: '~15, encrypted', column: 0, kind: 'external' },
        { id: 'create', label: 'Ingestion', sublabel: 'decrypt · validate · stage', column: 1, kind: 'entry' },
        { id: 'db', label: 'Relational store', column: 1, kind: 'store' },
        { id: 'queue', label: 'Queues', sublabel: 'fan-out · DLQ · deferred', column: 2, kind: 'queue' },
        { id: 'assign', label: 'Assignment', sublabel: 'internal routing', column: 3, kind: 'compute' },
        { id: 'lms', label: 'CRM integrations', sublabel: 'external systems', column: 3, kind: 'compute' },
        { id: 'reverse', label: 'Reverse feed', sublabel: 'rate-limited', column: 3, kind: 'compute' },
        { id: 'back', label: 'Status to partner', column: 4, kind: 'output' },
      ],
      edges: [
        { from: 'partner', to: 'create' },
        { from: 'create', to: 'db' },
        { from: 'create', to: 'queue' },
        { from: 'queue', to: 'assign' },
        { from: 'queue', to: 'lms' },
        { from: 'queue', to: 'reverse' },
        { from: 'reverse', to: 'back' },
      ],
    },

    evidence: [
      { kind: 'history', note: 'Top author in all three repositories, Dec 2024 to Sep 2026: about 45% of all commits, of which roughly half are merges from owning the release-integration branches across nine divergent lambda branches.' },
      { kind: 'history', note: 'First commit of both versions of the rules engine, January and March 2026.' },
      { kind: 'source', note: 'Architecture, configuration loading, queue handling and instrumentation read directly from the deployed branches.' },
    ],

    caveat:
      'The multi-window rate limiter in the reverse-feed path was started by a colleague; I built the deferred-queue and dead-letter handling layered on top of it. Infrastructure is not defined as code in these repositories, so queue configuration, concurrency and memory sizing were not visible to me when documenting this.',
  },

  // ─────────────────────────── SUBSTANTIAL ───────────────────────────
  {
    slug: 'batch-processing-rearchitecture',
    tone: 'ink',
    title: 'Batch Processing Re-architecture',
    summary:
      'Converted an always-on polling service into event-triggered compute that exists only while a file is being processed.',
    highlights: [
      'Always-on polling container to event-triggered compute',
      '2,880 daily poll cycles eliminated, 1,665 lines removed',
      'Exit codes the orchestrator can act on',
    ],
    tier: 'substantial',
    disciplines: ['Cloud & infrastructure', 'Backend'],
    period: 'Jan 2025 — May 2026',
    stack: ['Node.js', 'NestJS', 'AWS ECS', 'S3', 'Docker', 'OpenTelemetry'],
    fullStack: ['Node.js 20', 'NestJS', 'TypeScript', 'AWS ECS', 'S3', 'Docker', 'CodeBuild', 'OpenTelemetry'],

    problem:
      'A service that processed data files ran as a long-lived container on a managed Kubernetes cluster with a minimum of two replicas. Inside it, a timer fired every sixty seconds to check whether there was anything to do. Files arrived far less often than once a minute, so the overwhelming majority of those cycles found nothing — and because there were two replicas, both of them polled the same work.',

    architecture:
      'The application now boots as a dependency-injection context with no HTTP listener, reads the object key it should process from its environment, processes that one file, and exits with a status code the orchestrator reads as success or failure. The container exists only for the duration of one file. Uncaught exceptions and unhandled rejections are trapped, logged with explicit task-boundary markers, and turned into a failing exit code rather than a silent hang.',

    contribution:
      'I owned this migration end to end — the entry-point rewrite, the removal of the service scaffolding, the process-exit semantics, the container image change, and the delivery through to a release branch. I also collapsed a two-step authentication exchange into a single call, removing a round trip and one failure mode along with it.',

    outcome:
      'Computed from the previous configuration rather than measured: a sixty-second timer across a two-replica floor is 2,880 poll cycles a day, and files arrived far less often than once a minute, so the overwhelming majority found nothing. The migration diff removed 1,665 lines — the poller, the HTTP controllers, the ORM layer and a second data source the new shape no longer needed.',

    notes: [
      {
        title: 'Why exit codes were the whole point',
        body: 'A long-running service signals health through a probe; a task signals its outcome by exiting. Moving to task-based execution meant the process management layer had to go, because a supervisor that restarts a process on exit is actively harmful when exiting is how you report the result. The container command was changed to run the process directly, with a comment recording why — that is the kind of change someone reverts six months later for looking redundant.',
      },
      {
        title: 'Telemetry that survives the process ending',
        body: 'Short-lived processes lose their last logs. Telemetry is buffered in memory and flushed on an interval, so a process that exits promptly takes its most interesting records — the ones explaining why it exited — with it. Every exit path now awaits an explicit flush before terminating. It is a small fix and it is the difference between a failed task you can diagnose and one you cannot.',
      },
      {
        title: 'Honest accounting of the saving',
        body: 'The compute this freed is genuinely small. The replicas reserved only a slice of a shared node pool, so the direct infrastructure saving is modest and may in practice be absorbed by the cluster — which is why there is no cost percentage on this page. The real wins are elsewhere: no idle database or token connections, no permanently exposed HTTP surface, far less telemetry volume from cycles that did nothing, and the removal of a duplicate-processing hazard from two replicas polling the same work.',
      },
    ],

    evidence: [
      { kind: 'source', note: 'Polling interval and replica count read from the previous deployment manifests; the new entry point and container definition read from the migration branch.' },
      { kind: 'history', note: 'Sole author of the migration commits and the release integration.' },
    ],

    caveat:
      'The file is read into memory rather than streamed, and a re-run reprocesses from the start rather than resuming, so idempotency depends on the caller. Both were outside the scope of this migration and remain open.',
  },

  {
    slug: 'reconciliation-system',
    tone: 'rest',
    title: 'Integration Reconciliation System',
    summary:
      'A daily control report that catches a silently broken partner integration on the day it breaks, rather than when someone notices.',
    highlights: [
      'Sole author — 100% of the module by line attribution',
      'Exactly-once across replicas with no distributed lock',
      'Catches a silently broken integration the same day',
    ],
    tier: 'substantial',
    disciplines: ['Backend'],
    period: 'Aug 2026 — Sep 2026',
    stack: ['NestJS', 'TypeScript', 'MySQL', 'SNS', 'Scheduled jobs'],
    fullStack: ['NestJS', 'TypeScript', 'TypeORM', 'MySQL', 'SNS', 'Cron scheduling'],

    problem:
      'A platform that accepts records from partners and pushes them to several downstream systems has a specific failure mode: everything reports success, no errors are raised, and one integration has quietly stopped delivering. Nobody finds out until a business user asks why the numbers look wrong, by which point the gap is days wide.',

    architecture:
      'A scheduled job compares, per partner and per day, how many records were accepted against how many pushes were triggered to each downstream system and how many status updates came back, split by success and failure. The result is published as a single notification that another team renders and distributes. Alongside the schedule there is an on-demand backfill endpoint, a paginated log of past runs, and a preview endpoint that builds the exact payload without claiming or publishing anything — which doubles as the way you test it safely against production data.',

    contribution:
      'Sole author: the entire module is mine by line attribution — the schema, the queries, the scheduling, the claim protocol, the failure instrumentation and the HTTP surface.',

    notes: [
      {
        title: 'Exactly-once across replicas without a distributed lock',
        body: 'Every replica runs the same schedule, so without coordination the report is sent as many times as there are instances. Rather than introducing a lock service, each run derives a deterministic key from the window it covers and the reason it was triggered, and inserts it against a unique index. The duplicate-key error is the coordination: whoever inserts first owns the run, and everyone else steps aside. The key deliberately excludes anything clock-derived — two replicas starting a second apart would otherwise compute different keys, both succeed, and double-send with no error anywhere.',
      },
      {
        title: 'The receipt is written before the bookkeeping',
        body: 'The notification is recorded as sent before the run’s final status is written. That ordering looks wrong until you consider the failure it handles: if the last write fails, the row reads as failed while also carrying the delivery identifier proving the report went out. An operator can then tell "delivered, bookkeeping broke" apart from "never sent" — which is exactly the question that decides whether re-running is safe. Progress markers are likewise written before the async step they describe, so a process killed without throwing still shows how far it got.',
      },
      {
        title: 'Silence is the condition you most need to see',
        body: 'A partner that sent nothing produces no rows, and a report built from query results simply omits them — so the one partner whose integration is dead is the one missing from the report. Rows are generated by iterating the configured partner registry instead, zero-filling anything absent. The bug this avoids is the bug the system exists to catch.',
      },
      {
        title: 'Timezones on containers that think in UTC',
        body: 'The report covers a business day in a specific timezone, and the containers run in UTC. Parsing timestamps with the ambient zone rather than the stated one shifts the window by five and a half hours into the previous day — producing a report that is entirely plausible and entirely wrong. The scheduler pins its timezone explicitly and the window helper preserves the offset rather than normalising it away.',
      },
      {
        title: 'Adding a downstream system does not mean touching a query',
        body: 'Partners and tracked downstream systems are declared as data, and the report’s columns are derived from that declaration. Onboarding a new integration into the report is a configuration change, not a schema or query change — which matters, because a control report that is expensive to extend stops being extended and then stops being trusted.',
      },
    ],

    diagram: {
      caption: 'Every replica starts the job, one wins the claim, and one report goes out.',
      nodes: [
        { id: 'replicas', label: 'Every replica', sublabel: 'same daily schedule', column: 0, kind: 'entry' },
        { id: 'claim', label: 'Claim the run', sublabel: 'insert on a unique key', column: 1, kind: 'compute' },
        { id: 'registry', label: 'Partner registry', sublabel: 'includes silent partners', column: 1, kind: 'store' },
        { id: 'compare', label: 'Compare counts', sublabel: 'accepted, pushed, returned', column: 2, kind: 'compute' },
        { id: 'log', label: 'Run log', sublabel: 'progress and receipt', column: 2, kind: 'store' },
        { id: 'notify', label: 'One notification', sublabel: 'the daily report', column: 3, kind: 'output' },
      ],
      edges: [
        { from: 'replicas', to: 'claim' },
        { from: 'claim', to: 'compare', label: 'first one only' },
        { from: 'registry', to: 'compare' },
        { from: 'compare', to: 'log' },
        { from: 'compare', to: 'notify' },
      ],
    },

    evidence: [
      { kind: 'history', note: 'Sole author — 100% of lines across the module by blame.' },
      { kind: 'source', note: 'Claim protocol, ordering of instrumentation writes and timezone handling read directly from the module.' },
    ],

    caveat:
      'Reconciliation here means detection, not resolution: the system surfaces discrepancies and does not attempt to match or write them off. It also inherits a join from the existing schema that under-counts pushes whose completion callback was lost — documented in the code rather than papered over.',
  },

  {
    slug: 'multi-app-frontend',
    tone: 'sky',
    title: 'Multi-Application Frontend Architecture',
    summary:
      'Four sibling applications in one source tree, switchable at runtime with re-scoped auth and a deliberate cache handoff.',
    highlights: [
      'Four applications in one source tree, four base-path builds',
      'Switching re-issues a scoped token and evicts tenant caches',
      'Routes generated from the server’s permission model',
    ],
    tier: 'substantial',
    disciplines: ['Frontend architecture'],
    period: 'Jan 2026 — May 2026',
    stack: ['React', 'TypeScript', 'Vite', 'React Router', 'TanStack Query', 'Redux Toolkit'],
    fullStack: ['React', 'TypeScript', 'Vite', 'React Router', 'TanStack Query', 'Redux Toolkit', 'MUI'],

    problem:
      'A multi-tenant platform needed four distinct applications — each with its own navigation, permissions and domain — that users move between without re-authenticating, while sharing one component library, one design system and one build pipeline. Four repositories would have fragmented that shared layer. One tree built four times keeps it shared while letting each application be deployed and versioned on its own path.',

    architecture:
      'One source tree with four sibling application folders over a shared core, built four times with a different base path each time and deployed to four path prefixes. At runtime the shell holds the current application code in state, rebuilds the router when it changes, and forces a remount so no stale route tree survives the switch. Within each application, page routes are not statically declared — the shell walks the navigation menu returned by the API and generates routes through a component map, each wrapped in a permission gate.',

    contribution:
      'I authored the current switching architecture: the transitional handoff route, and then the rewrite of the router shell that introduced the event bridge between the switcher and the router, the memoised router construction and the forced remount. I also moved cache eviction out of the dropdown component and into that handoff route, and rolled a density-based design system across the application and the shared listing library.',

    notes: [
      {
        title: 'Switching applications is a security boundary, not a navigation event',
        body: 'Moving between applications exchanges the session for a token scoped to the destination. Treating it as routing would leave a user holding credentials for an application they have left. The switch checks for unsaved work, requests the new scoped token, and only then rebuilds the route tree.',
      },
      {
        title: 'A transitional route that exists to throw data away',
        body: 'Cached server state from the previous application is not just stale, it is wrong — it belongs to a different tenant scope. The switch lands on a dedicated route rendered outside the authenticated layout, which cancels in-flight requests and evicts scoped caches before the destination mounts. Doing this in the switcher component was the original approach, and the teardown had no guaranteed lifecycle there — the destination could begin fetching before the previous cache was cleared. Making the handoff a real route gave it somewhere to live with a lifecycle you can reason about.',
      },
      {
        title: 'Routes generated from the permission model',
        body: 'Because navigation comes from the server and is already permission-filtered, generating routes from it means the route table and the permission model cannot disagree. A user without access to a section does not have it hidden — the route does not exist in their application.',
      },
      {
        title: 'Density as a design-system primitive',
        body: 'Data-heavy internal tools have a real tension between readability and how much fits on screen. Rather than picking one, spacing, typography and control sizing were expressed as three token scales the user chooses between, threaded through the theme and applied across both the application and the shared listing library so a table and the page around it stay consistent.',
      },
    ],

    evidence: [
      { kind: 'history', note: 'Author of the handoff route and the router-shell rewrite; contributions across the application and the shared listing library, Jan to May 2026.' },
      { kind: 'source', note: 'Build configuration, router shell and switching flow read directly from the repository.' },
    ],

    caveat:
      'This architecture optimises for a shared core and coherent deployment, not for bundle size — there is no route-level code splitting, so each of the four builds ships the whole source tree regardless of which application it serves. That is a real trade-off, and worth naming rather than claiming a performance benefit the code does not deliver.',
  },

  // ──────────────────────────── SUPPORTING ────────────────────────────
  {
    slug: 'insurance-web-platform',
    tone: 'sky',
    title: 'Public Content & SEO Platform',
    summary:
      'A statically exported Next.js site over a headless CMS, where the engineering work is almost entirely about being found.',
    highlights: [
      'Found and fixed a bug blanking metadata on every product page',
      'Composable JSON-LD layer; sitemap owned by the CMS, not the route table',
      'Next.js App Router, fully static export over a headless CMS',
    ],
    tier: 'supporting',
    disciplines: ['Frontend architecture'],
    period: 'Dec 2024 — present',
    stack: ['Next.js', 'TypeScript', 'React', 'Static export'],
    fullStack: ['Next.js 14 (App Router)', 'React 18', 'TypeScript', 'MySQL', 'S3'],

    problem:
      'A public-facing content site in a competitive search category, where organic discovery is the point of the product and editors need to publish without a developer involved.',

    architecture:
      'Next.js App Router compiled to a fully static export, with all content pulled from a self-hosted headless CMS at build time. Four route groups each carry their own layout, metadata and analytics wiring. Static path generation is gated on the environment, so production enumerates every published slug while development and staging skip the crawl entirely.',

    contribution:
      'Most active and most recent contributor. My work is concentrated in structured data, metadata correctness, conversion tracking and the CMS-driven content pipeline.',

    notes: [
      {
        title: 'A metadata bug that was invisible and total',
        body: 'The metadata generator for product pages destructured a parameter name that did not match the route segment, so it always received undefined. Every product page had been shipping with no title, no description, no canonical URL and no social tags — while rendering perfectly for human visitors and raising no error anywhere. One renamed parameter restored the entire per-page metadata pipeline. It is a good reminder that the SEO layer has no runtime feedback loop: nothing fails, traffic just does not arrive.',
      },
      {
        title: 'Structured data as composable components',
        body: 'Rather than hand-writing JSON-LD per template, schema is emitted by small components — breadcrumbs, service, article listing — with site-wide organisation and website schema in the root layout. Fields sourced from the CMS are spread conditionally so an empty value never emits a key with an undefined value, which is the usual way structured data quietly fails validation.',
      },
      {
        title: 'The sitemap belongs to the editors',
        body: 'The sitemap is not generated from the route table. It is fetched from the CMS, where the sitemap plugin already tracks priority and change frequency per entry, and re-emitted in the framework’s typed format. Editors control what search engines are told about their own content, and there is one source of truth instead of two that drift.',
      },
    ],

    evidence: [
      { kind: 'history', note: 'Top contributor by commit count and most recent committer, Dec 2024 onward.' },
      { kind: 'source', note: 'Rendering strategy, metadata layer and sitemap pipeline read directly from the production branch.' },
    ],

    caveat:
      'Images are served through a pass-through loader rather than an optimising one, which is the largest single performance improvement still available on the site.',
  },

  {
    slug: 'enterprise-distribution-platform',
    tone: 'rest',
    title: 'Enterprise Distribution Platform',
    summary:
      'Leading delivery on a multi-tenant platform with a team of three — and personally landing the form framework into both of its frontends.',
    highlights: [
      'Lead delivery and technical direction for a team of three',
      'Landed the form framework into both product frontends',
      'Progressive rollout behind a server-side flag',
    ],
    tier: 'supporting',
    disciplines: ['Technical leadership', 'Frontend architecture'],
    period: 'May 2026 — present',
    stack: ['React', 'JavaScript', 'Spring Boot', 'MySQL', 'AWS'],
    fullStack: [
      'React (CRA)',
      'JavaScript',
      'Java 17',
      'Spring Boot',
      'MyBatis',
      'MySQL',
      'AWS CodeBuild',
      'CodeDeploy',
      'EC2',
    ],

    problem:
      'A multi-tenant platform for distributing insurance products through partner organisations, spanning a back-office application and a customer-facing marketplace over a shared metadata-driven backend. Proposal forms differ per product and had been hand-built, so every new product meant new form code.',

    architecture:
      'A metadata-driven kernel consumed as a library by the platform service, where entities, columns, menus, permissions and actions are seeded as configuration rather than declared in code. Two React applications sit on top. Access control is role by module by action, enforced server-side and mirrored in the client’s route table. Tenancy runs through an enterprise and organisation hierarchy with relationship traversal.',

    contribution:
      'I lead delivery and technical direction with a team of three. My own code contribution is deliberately narrow: I integrated the form framework into both frontends — the private-registry wiring, the provider and renderer mount points, a shared form instance for save-draft, and the step-controlled wizard — against a backend model in which each form’s layout, fields and rules exist as published and unpublished copies. I also took over the customer-facing application’s deployment pipeline, replacing a manual process, and drove cross-repository work such as event logging, preceded by a written scope document naming the affected components.',

    outcome:
      'Rolled out progressively behind a server-side flag, with the previous hand-built form path retained alongside the new renderer so the migration could proceed product by product rather than as a single cutover.',

    notes: [
      {
        title: 'Leading is mostly deciding what not to build',
        body: 'The platform already had a hand-rolled form renderer. Replacing it wholesale would have meant a long freeze and a risky release. Keeping both paths behind a flag stored with the form definition meant the new renderer proved itself one product at a time, and a rollback was a database change rather than a deployment.',
      },
      {
        title: 'Publishing as a data model, not a workflow',
        body: 'Forms carry both a published and an unpublished copy of their layout, fields and rules. Publishing is a copy from one to the other. That keeps editing safe by construction — nothing an author does can reach production until the copy happens — without needing a separate approval system. That model lives in the platform’s metadata kernel; my work sat on the client side of it.',
      },
    ],

    evidence: [
      { kind: 'history', note: 'Commit distribution matches a lead rather than a primary implementer: low line volume, concentrated in integration, release branches and pull-request merges.' },
      { kind: 'source', note: 'Framework consumption, the published/unpublished form model and the rollout flag read directly from the repositories.' },
      { kind: 'attested', note: 'Team size of three, delivery leadership, and the date the role started.' },
    ],

    caveat:
      'The backend is Java and Spring Boot and is my team’s work, not mine — I set direction and review it rather than write it. My own commits here are integration, release and pipeline work, which is what a lead’s commit history should look like.',
  },
] as const;

export const FLAGSHIP_PROJECTS = PROJECTS.filter((p) => p.tier === 'flagship');
export const OTHER_PROJECTS = PROJECTS.filter((p) => p.tier !== 'flagship');

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
