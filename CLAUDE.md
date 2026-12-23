# Jerna Digital - Project Documentation for Claude

## Project Overview

Jerna Digital is the website of Jose Escobar's consulting business: fractional CTO, technical consulting, engineering management and AI adoption for the engineering teams of early-stage startups.

## Tech Stack

- **Runtime:** Node.js 26 LTS (pinned in `.nvmrc`, used by CI)
- **Framework:** Astro 7.x with React islands
- **Styling:** Tailwind CSS 4.x with custom design tokens
- **Animation:** CSS, plus a small spring for the dial (`fraction-dial.client.ts`)
- **Type Safety:** TypeScript (strict mode)
- **Linting:** ESLint 10 (typescript-eslint, eslint-plugin-astro, eslint-plugin-jsx-a11y-x, eslint-plugin-react-hooks) + Prettier
- **Testing:** Playwright (E2E)
- **Forms:** Web3Forms (third-party service)
- **Hosting:** GitHub Pages (static)

## Key Commands

```bash
# Development
npm run dev          # Start dev server at localhost:4321
npm run build        # Type check + build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues
npm run format       # Format with Prettier
npm run format:check # Check formatting
npm run typecheck    # Run TypeScript checks

# Testing
npm run test         # Run Playwright tests
npm run test:ui      # Run Playwright with UI
```

## Validating Changes

All changes must pass the following checks before being considered complete:

1. **Linting:** `npm run lint` must pass with no errors
2. **Formatting:** `npm run format:check` must pass (run `npm run format` to fix)
3. **Build:** `npm run build` must complete successfully

Run all validations with:

```bash
npm run lint && npm run format:check && npm run build
```

### Before Opening a PR

Local (Desktop Chrome only) E2E tests must pass before opening a pull request:

```bash
npm run test:local
```

### When a PR is Already Open

If a PR is already open for the current branch, Local (Desktop Chrome only) E2E tests must pass before committing additional changes:

```bash
npm run test:local
```

### Documentation Requirements

Documentation must be kept up to date as part of any change. When making changes, update the relevant documentation files:

| Change Type                            | Documentation to Update                                                       |
| -------------------------------------- | ----------------------------------------------------------------------------- |
| New/changed npm scripts                | `CLAUDE.md` (Key Commands), `README.md`                                       |
| New/changed environment variables      | `CLAUDE.md` (Environment Variables), `README.md`                              |
| Project structure changes              | `CLAUDE.md` (Project Structure)                                               |
| Architectural decisions                | `docs/decisions/` (create new ADR), `CLAUDE.md` (Key Architectural Decisions) |
| New dependencies or tech stack changes | `CLAUDE.md` (Tech Stack), `docs/architecture.md`                              |
| Design token changes                   | `docs/design-tokens.md`                                                       |
| New component patterns                 | `CLAUDE.md` (Component Patterns)                                              |
| CI/CD or deployment changes            | `README.md`, relevant workflow files                                          |
| New coding conventions                 | `CLAUDE.md` (Coding Conventions)                                              |

**Documentation files:**

- `CLAUDE.md` - Primary reference for Claude Code (this file)
- `README.md` - Public-facing project documentation
- `docs/architecture.md` - System architecture overview
- `docs/design-tokens.md` - Design system documentation
- `docs/decisions/` - Architecture Decision Records (ADRs)

**ADR naming convention:** `NNNN-short-description.md` (e.g., `0004-add-dark-mode.md`)

## Git Hooks

Git hooks are managed by [Husky](https://typicode.github.io/husky/) and run automatically.

### Pre-commit Hook

Runs before each commit to validate the codebase:

```bash
npm run lint         # Check for linting errors
npm run format:check # Check code formatting
npm run typecheck    # TypeScript type checking
npm run build        # Build the project
```

If any check fails, the commit is blocked until the issue is fixed.

### Pre-push Hook

Runs before pushing to remote:

```bash
npm run test:local       # Run Playwright E2E tests
```

If tests fail, the push is blocked until tests pass.

### Skipping Hooks

In rare cases where you need to bypass hooks (e.g., WIP commits):

```bash
git commit --no-verify -m "WIP: work in progress"
git push --no-verify
```

**Note:** Use sparingly. CI will still catch issues, but it's better to fix them locally.

### Hook Installation

Hooks are installed automatically when running `npm install` via the `prepare` script. If hooks aren't working, run:

```bash
npm run prepare
```

## Git Workflow

### Repository Info

- **Remote:** `josescgar/jerna-digital`
- **Main branch:** `main`

### Branching Strategy (Trunk-Based Development)

- `main` is the trunk - always deployable
- Create short-lived feature branches from `main`
- Merge back to `main` frequently via pull requests

### Branch Naming Convention

Format: `type/description`

**Types:**

- `feature/` - New features
- `fix/` - Bug fixes
- `chore/` - Maintenance tasks (deps, config)
- `docs/` - Documentation updates
- `refactor/` - Code refactoring

**Examples:**

- `feature/add-contact-form`
- `fix/header-navigation`
- `chore/update-dependencies`

### Commit Message Format (Conventional Commits)

Format: `type(scope): description`

**Types:** `feat`, `fix`, `chore`, `docs`, `refactor`, `test`, `style`

**Examples:**

- `feat(contact): add form validation`
- `fix(header): correct mobile menu z-index`
- `chore(deps): update astro to 5.1`

## Project Structure

```
src/
├── components/
│   ├── ui/           # shadcn/ui style form components, theme toggle
│   ├── fraction/     # The dial, pies and the half-hour clock
│   ├── layout/       # Header, Footer, Logo (Astro components)
│   ├── sections/     # Page sections (Hero, Ai, CareerPlates, WorkFeature, Call)
│   └── interactive/  # React islands (ContactForm)
├── content/
│   ├── legal/        # Privacy notice (bilingual)
│   ├── portfolio/    # MDX portfolio entries (bilingual)
│   └── config/       # Site configuration
├── layouts/          # BaseLayout.astro (main layout with SEO)
├── pages/            # Astro pages (i18n routing)
│   ├── 404.astro
│   └── [...lang]/          # Optional locale segment (e.g., /, /es/*)
│       ├── index.astro
│       ├── about.astro
│       ├── services.astro
│       ├── contact.astro
│       ├── privacy.astro
│       └── portfolio/
│           ├── index.astro
│           └── [slug].astro
├── styles/
│   └── global.css    # Design tokens + Tailwind config
├── features/         # Shared domain/business logic
│   ├── common/
│   │   ├── common.utils.ts
│   │   ├── contact.utils.ts
│   │   └── routes.utils.ts
│   ├── fraction/
│   │   └── fraction.utils.ts
│   ├── i18n/
│   │   ├── i18n.translations.ts
│   │   └── i18n.utils.ts
│   ├── seo/
│   │   └── structured-data.utils.ts
│   └── theme/
│       └── theme.utils.ts
└── assets/           # Static assets
```

## Key Architectural Decisions

### Astro Islands Architecture

- Most components render as static HTML (no JS)
- React islands only for interactive features (ContactForm)
- Use `client:load` for immediately interactive components
- Use `client:visible` for below-fold interactivity

### Design System ("Fraction", ADR 0011)

- One idea: "How much CTO do you need?", answered in eighths of a pie. Graphics are plates and slices
- Three colours per palette (`--bg`, `--pie`, `--ink`), selected by `data-eighths` and paired light/dark with `light-dark()`
- The amount picked on the home page is kept in `sessionStorage` and repaints every page
- Typography: Gabarito for everything
- Bespoke sections use scoped `<style>` with the palette variables; Tailwind is for form components and small utilities
- Reference: `docs/design-tokens.md`

### Theme System (Light/Dark Mode)

- **Default:** Dark theme
- **Detection:** Stored preference (`localStorage.jerna-theme`) → System preference → Default
- **Implementation:** `data-theme` attribute on `<html>` sets `color-scheme`; palettes use `light-dark()`
- **FOUC Prevention:** Inline script in `<head>` sets theme before render
- **Shared domain logic:** `src/features/theme/theme.utils.ts`
- **Component wiring:** `src/components/ui/theme-toggle.client.ts`
- **Toggle UI:** `src/components/ui/ThemeToggle.astro` (desktop and mobile)

### i18n Architecture

- **Languages:** English (default) and Spanish
- **URL Structure:** English at root (`/about`), Spanish with prefix (`/es/about`)
- **Routing:** Optional locale segment via `src/pages/[...lang]/` with Astro i18n `prefixDefaultLocale: false`
- **Translations:** `src/features/i18n/i18n.translations.ts` with type-safe `TranslationStrings` interface
- **Shared domain logic:** `src/features/i18n/i18n.utils.ts`
- **Component wiring:** `src/components/layout/header.client.ts`
- **SEO:** hreflang tags and og:locale meta tags per language
- **Language Switcher:** A link to the other language in the header, saves preference to localStorage
- **URLs:** `getLocalizedPath()` always returns a trailing slash, matching canonical URLs
- **Default selection:** On unprefixed URLs, a small inline script redirects to the preferred language based on stored preference → browser language → English

### SEO / OG Meta Tags

- **Dedicated SEO keys:** `seo` section in `TranslationStrings` provides `title`, `description` and `ogTitle` for each page
- **BaseLayout props:** `title` and `description` are required; `ogTitle` and `ogDescription` default to them. `structuredData` adds JSON-LD nodes to the site-wide graph (`structured-data.utils.ts`)
- **OG image:** `public/og-image.png` and `og-image-es.png` (1200x630), generated via `scripts/generate-brand-assets.ts`
- **Portfolio entries:** Can optionally specify `ogTitle` and `ogDescription` in MDX frontmatter
- **Target lengths:** `<title>` up to 60 chars including the brand, `og:title` 40-65 chars, descriptions 110-160 chars (home up to 150)

### Component Patterns

- UI components follow shadcn/ui patterns (forwardRef, CVA variants)
- Use `cn()` utility for class merging (clsx + tailwind-merge)
- Astro components for static content, React for interactivity
- Hybrid client logic organization for interactive Astro components:
  - `*.astro` for presentation and data attributes
  - `*.client.ts` for colocated browser wiring (events, DOM state)
  - `src/features/<domain>/*.utils.ts` for shared domain logic
- Inline `<script>` in `.astro` is only allowed for pre-render bootstrap exceptions (for example theme FOUC prevention and unprefixed URL language negotiation)

## Coding Conventions

### Naming

- React/static components: PascalCase (`Button.tsx`, `HeroSection.astro`)
- Utilities: camelCase (`formatDate.ts`)
- Types/Interfaces: PascalCase (`ButtonProps`)
- CSS custom properties: kebab-case (`--color-primary`)
- Interactive Astro suffixes: `*.client.ts`, `*.utils.ts`

### Imports

1. External dependencies (alphabetical)
2. Internal absolute imports (`@/components/*`)
3. Relative imports

### TypeScript

- Strict mode enabled
- Explicit return types on exported functions
- Use `type` imports for types only

### Comments

- Avoid writing comments that add no value and keep verbosity low

## Environment Variables

```bash
# .env.local (not committed)
PUBLIC_WEB3FORMS_ACCESS_KEY=your-access-key-here
```

## Testing

E2E tests in `tests/` directory:

- `navigation.spec.ts` - Page navigation (English and Spanish)
- `contact-form.spec.ts` - Form validation and submission
- `responsive.spec.ts` - Responsive layout tests
- `accessibility.spec.ts` - A11y checks
- `seo.spec.ts` - Meta tags, structured data, and hreflang verification
- `i18n.spec.ts` - Language switching, URL structure, localStorage preference
- `theme.spec.ts` - Theme toggle, localStorage persistence, FOUC prevention
- `fraction.spec.ts` - The dial, palette contrast, 404 page

### CI Testing Strategy (3-Tier)

CI runs different levels of E2E testing based on PR state:

| Tier             | Trigger                    | What runs                                     | ~Time  |
| ---------------- | -------------------------- | --------------------------------------------- | ------ |
| **Draft PR**     | `pull_request` (draft)     | Lint + format + typecheck only                | ~1 min |
| **Ready PR**     | `pull_request` (not draft) | Above + E2E on Desktop Chrome only            | ~3 min |
| **Push to main** | `push` (after merge)       | Above + E2E on Desktop Chrome + Mobile Safari | ~5 min |

The pre-push hook (`.husky/pre-push`) also runs Desktop Chrome-only E2E tests locally before push.

**Superseded runs:** a new push to a PR cancels that PR's older CI run, and a new merge to `main` cancels the older `main` run. Different PRs never cancel each other. A cancelled `main` run does not deploy; its changes ship with the next `main` run that passes. Cancelled or failed runs never interrupt a deploy in progress.

## Known Constraints

1. **Static Site:** No server-side code, forms via Web3Forms
2. **GitHub Pages:** No custom headers (security headers via meta tags)
3. **Performance:** Target < 100KB JS bundle, LCP < 1.5s
4. **Privacy:** Any new cookie, analytics tool or third-party service must be added to `src/content/legal/privacy-{en,es}.md`

## Common Tasks

### Adding a new page

1. Create localized page at `src/pages/[...lang]/new-page.astro` with `getStaticPaths()`
2. Import `BaseLayout` and pass `lang` prop
3. Add translations to `src/features/i18n/i18n.translations.ts` (both `en` and `es`)
4. Add `seo.newPage` with `title`, `description` (110-160 chars) and `ogTitle` (40-65 chars) to both language objects
5. Spread it into `BaseLayout`: `{...t.seo.newPage}`
6. Add navigation link in `src/components/layout/Header.astro` using `getLocalizedPath()`

**Page pattern example:**

```astro
---
import {
  getTranslations,
  type Language,
} from '@/features/i18n/i18n.translations';
import { getLangPaths } from '@/features/i18n/i18n.utils';
import BaseLayout from '@/layouts/BaseLayout.astro';

export const getStaticPaths = getLangPaths;

interface Props {
  lang: Language;
}

const { lang } = Astro.props;
const t = getTranslations(lang);
---

<BaseLayout lang={lang} {...t.seo.newPage}>
  <!-- content using t.* -->
</BaseLayout>
```

### Adding a new UI component

1. Create in `src/components/ui/ComponentName.tsx`
2. Export from `src/components/ui/index.ts`
3. Follow shadcn/ui patterns (forwardRef, CVA for variants)

### Adding translations

1. Update `TranslationStrings` interface in `src/features/i18n/i18n.translations.ts`
2. Add strings to both `translations.en` and `translations.es` objects
3. Use `t.key.subkey` pattern in components
4. For React components, pass translations as props

**Adding a new language:**

1. Add language code to `languages` object in `src/features/i18n/i18n.translations.ts`
2. Add locale metadata to `localeMetadata` object
3. Add complete translation object (e.g., `translations.fr`)
4. Update `astro.config.mjs` to add the locale

### Adding a new portfolio item

1. Create MDX files in `src/content/portfolio/` using the pattern `{slug}-{lang}.mdx` (e.g., `project-name-en.mdx`, `project-name-es.mdx`)
2. Include required frontmatter: `title`, `client`, `industry`, `summary`, `tags`, `lang` (Language enum value), `urlSlug` (URL-safe identifier)
3. Set `draft: false` when ready to publish, `featured: true` for priority listing
4. The detail page route (`[slug].astro`) and index page query the collection automatically

**Note:** Use `urlSlug` (not `slug`) in frontmatter — Astro reserves `slug` for internal use.

### Modifying palettes or tokens

1. Edit the palette blocks in `src/styles/global.css`, giving each colour a light and a dark value with `light-dark()`
2. Run `tests/fraction.spec.ts`, which checks contrast for every palette in both themes
3. Update `docs/design-tokens.md`

### Regenerating favicons, logo.png and social images

```bash
node scripts/generate-brand-assets.ts   # reads src/assets/logo/
```

## Claude Skills

Claude Code has custom skills (slash commands) available for this project:

### `/create-issue <type> <title>`

Create standardized GitHub issues with proper templates and labels.

**Arguments:**

- `type`: One of `feature`, `fix`, `hotfix`, `chore`, `docs`, `refactor`
- `title`: Brief description of the issue

**Example:**

```
/create-issue feature Add dark mode toggle
```

**What it does:**

- Asks clarifying questions based on issue type
- Creates label if it doesn't exist
- Generates structured issue body from template
- Creates the issue with appropriate labels

### `/make-release <pr-number>`

Automate the release process following Semver conventions.

**Arguments:**

- `pr-number`: The pull request number to merge and release

**Example:**

```
/make-release 42
```

**What it does:**

1. **Validation**: Verifies PR is mergeable, extracts issue number and commits
2. **Versioning**: Asks for release type (patch/minor/major), suggests version, confirms with user
3. **Release**: Merges PR, generates changelog, creates GitHub release with tag
4. **Cleanup**: Closes related issue, optionally deletes feature branch

**Version bumping:**

- Patch (v1.2.3 → v1.2.4): Bug fixes and minor changes
- Minor (v1.2.3 → v1.3.0): New features, backwards compatible
- Major (v1.2.3 → v2.0.0): Breaking changes

**References:**

- `.claude/skills/make-release/references/semver-guide.md` - Semantic versioning guide
- `.claude/skills/make-release/references/changelog-template.md` - CHANGELOG formatting examples
