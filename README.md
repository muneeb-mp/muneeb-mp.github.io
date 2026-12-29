# Portfolio — Muneeb Phansopkar

Personal site and printable CV. Static, deployed to GitHub Pages.

**Production:** https://muneeb-mp.github.io

---

## Stack

| Choice | Why |
| --- | --- |
| **Astro 5** | Ships zero JavaScript by default. The site is almost entirely static content, so a framework runtime would be dead weight. Static output maps directly onto what GitHub Pages serves. |
| **TypeScript (strict)** | All content is typed (`src/data/types.ts`), so a broken reference fails the build rather than rendering an empty section. |
| **Tailwind CSS v4** | CSS-first configuration. Design tokens are declared once in `@theme` and consumed as utilities. |
| **No UI framework** | Every interactive element here — theme toggle, mobile menu, the hero structure, playing the project drawings on scroll for touch screens, copy-to-clipboard — is a handful of lines of DOM code. React was evaluated and removed: it would have shipped a runtime to render text that never changes. |
| **Self-hosted variable font** | One `woff2` file (Archivo, variable on weight and width), no third-party request, no external dependency on a font CDN. |

Total first-visit payload is roughly **160 KB** — HTML, CSS and one font. No external JavaScript requests: Astro inlines the few scripts directly into the HTML.

---

## Running locally

```bash
pnpm install
pnpm dev          # http://localhost:4321
```

## Building

```bash
pnpm build        # runs `astro check` first, then builds to dist/
pnpm preview      # serve the production build locally
```

`pnpm build` type-checks before it builds, so a type error fails the build instead of shipping a broken page. Use `pnpm build:fast` to skip the check while iterating.

---

## Deploying to GitHub Pages

Two options. Both work; the first needs no manual steps after the initial setup.

### Option A — GitHub Actions (recommended)

`.github/workflows/deploy.yml` builds and publishes on every push to `main`.

1. Push this project to `muneeb-mp/muneeb-mp.github.io`.
2. In the repository: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Push to `main`. The workflow builds and deploys.

Free for public repositories, with no Actions minute limits.

### Option B — copying the build output manually

1. `pnpm build`
2. Copy the **entire contents** of `dist/` to the repository root.
3. Commit and push.

> **Copy `dist/.nojekyll` too.** It is a hidden file, so a drag-and-drop copy or `cp dist/* .` will silently miss it. Without it, GitHub Pages runs the output through Jekyll, which ignores every directory starting with an underscore — including `_astro/`, which holds all the CSS and fonts. The site would load as unstyled HTML.
>
> Use `cp -r dist/. .` (note the trailing `/.`) rather than `cp -r dist/* .`.

### Base path

`base` is left at the default `/` because this is a GitHub **user** site served from the domain root. If this were ever moved to a project repository served from `/repo-name/`, `base` in `astro.config.mjs` would need to change and every internal link would need auditing.

---

## Editing content

All copy lives in `src/data/`. No prose is hardcoded in components.

| File | Contains |
| --- | --- |
| `site.ts` | Production URL, name, role, meta description, contact links, navigation. |
| `profile.ts` | Hero copy, the hero structure and its captions, engineering philosophy, skills, career timeline, leadership. |
| `projects.ts` | Every project: problem, architecture, contribution, engineering notes, diagrams, evidence, caveats. |
| `wall.ts` | Order and width of the project blocks on the homepage. "More work" follows the same order. |
| `resume.ts` | CV roles and bullets. Composed from `projects.ts` so the two cannot silently diverge. |
| `types.ts` | The content model. Read this first. |

Career length is **derived** from `CAREER_START` in `profile.ts`, not hardcoded — the site will not quietly become wrong.

`resume.ts` throws at build time if it references a project slug that no longer exists in `projects.ts`, so deleting a project cannot leave a dangling CV entry.

### Two rules for this content

1. **`projects.ts` has a privacy contract at the top of the file. Read it before adding a line.** No client names, no internal URLs, no identifiers, no credentials.
2. **No invented metrics.** Every number on this site is either computed from committed source or personally attested — and the `evidence` array on each project records which. If a claim cannot be sourced, it does not go on the site.

---

## The resume

`/resume` is a print-first page. Open it, press **Save as PDF**, and choose “Save as PDF” as the print destination. It prints to two full pages on A4 and Letter, so check the page count after adding bullets.

There is deliberately no separate PDF file in the repository. A checked-in PDF is a second copy of the truth that goes stale the moment the site is edited; generating it from the page means the CV and the site cannot disagree.

The page is `noindex` and excluded from the sitemap — it is a document to hand to someone, not a page to rank.

---

## Project structure

```
src/
  data/          content and the type model — everything editable lives here
  layouts/       BaseLayout: head, SEO, structured data, theme bootstrap
  components/    Header, Footer, ThemeToggle, Structure (the hero),
                 ProjectBlock, Exhibit (one drawing per project),
                 PrincipleDrawing (one per principle),
                 ArchitectureDiagram
  pages/
    index.astro           homepage
    work/[slug].astro     one page per project, statically generated
    resume.astro          print-first CV
    404.astro             served by Pages as /404.html
    robots.txt.ts         generated so the sitemap URL cannot drift
  styles/global.css       design tokens, base styles, utilities
public/
  favicon.svg
  og.png                  1200x630 social preview
  .nojekyll               see the deployment note above
```

## Design

The homepage headline is drawn literally: what I built is the bottom row of blocks, what depends on it rests on top, and taking a foundation away drops everything above it. `STRUCTURE` in `profile.ts` drives it. Only add a dependency there that `projects.ts` can source.

The rest of the page is built from the same blocks. `WALL` in `src/data/wall.ts` sets the order and width of each project block; the build fails if a project is missing from it. A project's `tone` in `projects.ts` sets the colour of its block and its page. A new project also needs a drawing in `Exhibit.astro`.

In the hero, `load` (dark red) is something I built and `rest` (yellow) is something standing on it. `sky` is the page header colour, and the heavy line under it is the ground. `public/og.png` shows the same structure and is a static image, so update it by hand if the hero changes.

## Theming

Light-first with a dark toggle. The theme is set on `<html data-theme>` by a small inline script in `<head>` that runs before first paint, so there is no flash of the wrong theme. The choice persists in `localStorage`; if storage is unavailable the script fails silently and the OS preference applies.

Every colour is a token in `src/styles/global.css`, defined for both themes. No colour has its only definition inside a dark-mode block.
