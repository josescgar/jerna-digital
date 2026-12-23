# Jerna Digital

Website of Jerna Digital: fractional CTO, technical consulting and AI adoption for the engineering teams of early-stage startups.

## Tech Stack

- **Framework:** [Astro](https://astro.build/) with React islands
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) v4
- **Animation:** CSS
- **Type Safety:** TypeScript (strict mode)
- **Linting:** ESLint 10 + Prettier
- **Testing:** [Playwright](https://playwright.dev/)
- **Forms:** [Web3Forms](https://web3forms.com/)

## Getting Started

### Prerequisites

- Node.js 26 LTS (see `.nvmrc`; run `nvm use`)
- npm 11 or later

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) in your browser.

## Commands

| Command           | Action                            |
| :---------------- | :-------------------------------- |
| `npm run dev`     | Start development server          |
| `npm run build`   | Type check + build for production |
| `npm run preview` | Preview production build          |
| `npm run lint`    | Run ESLint                        |
| `npm run format`  | Format with Prettier              |
| `npm run test`    | Run Playwright tests              |

## Git Hooks

This project uses [Husky](https://typicode.github.io/husky/) to run automated checks:

- **Pre-commit:** Runs lint, format check, type check, and build
- **Pre-push:** Runs E2E tests

Hooks are installed automatically via `npm install`. To skip hooks temporarily, use `--no-verify`:

```bash
git commit --no-verify -m "message"
git push --no-verify
```

## Languages

The site supports multiple languages:

- **English** - Default language, served at root URLs (`/`, `/about/`, `/services/`, etc.)
- **Spanish** - Available at `/es/` prefix (`/es/`, `/es/about/`, `/es/services/`, etc.)

Language preference is saved to localStorage and can be changed via the language switcher in the header.

On unprefixed URLs (e.g. `/about`), the site will default to the stored language
preference if present. Otherwise, it will use the browser language when it
matches a supported language, falling back to English.

## Architecture Pattern

The project uses a pragmatic hybrid pattern for interactive Astro code:

- `*.astro` keeps presentation, props, and data attributes.
- `*.client.ts` keeps component-local browser wiring (DOM events and state sync).
- `src/features/<domain>/*.utils.ts` keeps shared business/domain logic.
- Inline scripts in `.astro` are reserved for pre-render bootstrap exceptions only
  (for example theme FOUC prevention and unprefixed URL language negotiation).

## Project Structure

```
src/
├── components/
│   ├── fraction/     # The dial and its pies
│   ├── ui/           # Form components, theme toggle
│   ├── layout/       # Header, Footer, Logo
│   ├── sections/     # Page sections
│   └── interactive/  # React islands
├── content/
│   ├── legal/        # Privacy and legal notices
│   └── portfolio/    # MDX portfolio entries
├── layouts/          # Base layout with SEO
├── pages/            # Astro pages (i18n)
│   └── [...lang]/    # Optional locale segment (e.g., /, /es/*)
├── styles/           # Global CSS + design tokens
├── features/         # Shared domain/business logic
│   ├── common/
│   │   ├── common.utils.ts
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
```

## Documentation

- [CLAUDE.md](./CLAUDE.md) - Project documentation for Claude Code
- [Architecture](./docs/architecture.md) - System architecture overview
- [Design Tokens](./docs/design-tokens.md) - Design system reference
- [ADRs](./docs/decisions/) - Architecture Decision Records

## Environment Variables

Create a `.env.local` file in the root directory:

```bash
PUBLIC_WEB3FORMS_ACCESS_KEY=your-access-key-here
```

Get your access key from [Web3Forms](https://web3forms.com/).

## Deployment

The site is deployed to GitHub Pages via GitHub Actions:

1. Push to `main` triggers CI (lint, format, typecheck, E2E tests)
2. After CI passes, the deploy workflow builds the site
3. Site is deployed to GitHub Pages

A newer push cancels the older CI run for the same pull request or for `main`. If `main`'s run is cancelled, those changes deploy once the newer run passes. Only a newer deploy can replace one in progress; a cancelled or failed CI run cannot.

`PUBLIC_WEB3FORMS_ACCESS_KEY` must be configured in the `github-pages` environment secrets so it is available during the deploy build job.

Manual deployment is available via the Actions tab (`workflow_dispatch`), bypassing CI.

## License

Private - All rights reserved.
