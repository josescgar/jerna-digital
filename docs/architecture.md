# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        GitHub Pages                          │
│                    (Static File Hosting)                     │
└─────────────────────────────────────────────────────────────┘
                              ↑
                        Deploy (CI/CD)
                              ↑
┌─────────────────────────────────────────────────────────────┐
│                     GitHub Actions                           │
│              (Build, Test, Deploy Pipeline)                  │
└─────────────────────────────────────────────────────────────┘
                              ↑
                         Git Push
                              ↑
┌─────────────────────────────────────────────────────────────┐
│                    Astro Build Process                       │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   .astro    │  │    .tsx     │  │    .mdx     │         │
│  │  Components │  │   Islands   │  │   Content   │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│         ↓                ↓                ↓                 │
│  ┌───────────────────────────────────────────────┐         │
│  │              Static HTML/CSS/JS                │         │
│  │        (Optimized, Minified, Tree-shaken)      │         │
│  └───────────────────────────────────────────────┘         │
└─────────────────────────────────────────────────────────────┘
```

## Component Architecture

### Astro Islands Model

```
┌─────────────────────────────────────────────────────────────┐
│                        Page (Astro)                          │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                BaseLayout.astro                      │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ │   │
│  │  │   Header    │  │    Main     │  │   Footer    │ │   │
│  │  │   (Static)  │  │   Content   │  │   (Static)  │ │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘ │   │
│  │                         │                           │   │
│  │         ┌───────────────┼───────────────┐          │   │
│  │         ↓               ↓               ↓          │   │
│  │  ┌───────────┐   ┌───────────┐   ┌───────────┐   │   │
│  │  │  Section  │   │  Section  │   │   Island  │   │   │
│  │  │  (Static) │   │  (Static) │   │  (React)  │   │   │
│  │  └───────────┘   └───────────┘   └───────────┘   │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘

Legend:
[Static] = Rendered at build time, no JavaScript
[React]  = Hydrated client-side with client:load directive
```

### Component Hierarchy

```
components/
├── fraction/              # The pie, in all its forms
│   ├── FractionDial.astro      # → Draggable pie on the home page
│   ├── fraction-dial.client.ts # → Spring, pointer and keyboard wiring
│   ├── HalfHour.astro          # → The free call, as a clock
│   └── Pie.astro               # → Small static pie
│
├── ui/                    # Base components (atoms)
│   ├── Button.tsx         # → Variants: primary, link
│   ├── Input.tsx          # → With error state support
│   ├── Textarea.tsx       # → With error state support
│   ├── Label.tsx          # → With required indicator
│   └── ThemeToggle.astro
│
├── layout/                # Layout components
│   ├── Header.astro            # → Navigation shell
│   ├── header.client.ts        # → Menu/language wiring
│   ├── Footer.astro       # → Wordmark, links
│   └── Logo.astro         # → Inlined SVG logo
│
├── sections/              # Page sections (molecules)
│   ├── HeroSection.astro  # → Question, dial and answers
│   ├── AiSection.astro    # → AI for engineering teams
│   ├── CareerPlates.astro
│   ├── WorkFeature.astro
│   ├── CallSection.astro
│   ├── BookingCalendar.astro      # → Month card that opens the Google Calendar frame
│   └── booking-calendar.client.ts # → Draws the month, loads the frame on click
│
└── interactive/           # React islands
    └── ContactForm.tsx    # → Form with validation + Web3Forms

features/
├── common/
│   ├── common.utils.ts        # → Cross-domain utilities (cn, formatters)
│   └── routes.utils.ts        # → Shared route constants
├── fraction/
│   └── fraction.utils.ts      # → Pie geometry, stored amount
├── i18n/
│   ├── i18n.translations.ts  # → Translation catalog and locale metadata
│   ├── i18n.utils.ts         # → Path + language preference business logic
├── seo/
│   └── structured-data.utils.ts # → JSON-LD graph
└── theme/
    └── theme.utils.ts   # → Theme preference business logic
```

## Data Flow

### Contact Form Submission

```
┌──────────────┐     ┌───────────────┐     ┌──────────────┐
│    User      │────>│  ContactForm  │────>│  Web3Forms   │
│   Browser    │     │   (React)     │     │     API      │
└──────────────┘     └───────────────┘     └──────────────┘
                            │                     │
                            │ 1. Validate         │
                            │ 2. Show loading     │
                            │ 3. POST request ────┘
                            │
                            ↓
                     ┌───────────────┐
                     │  Success/Error │
                     │    Message     │
                     └───────────────┘
```

### Booking a Call

The contact page links to a Google Calendar booking page. With JavaScript, the click loads that page in a frame instead of following the link. Nothing is requested from Google before the click (ADR 0012).

### i18n Data Flow

```
┌──────────────┐     ┌───────────────┐     ┌──────────────┐
│    Page      │────>│ getTranslations() │────>│ translations │
│  (.astro)    │     │                   │     │    object    │
└──────────────┘     └───────────────┘     └──────────────┘
                            │
                            ↓
                     t.nav.about = "About"
                     t.hero.title = "How much CTO do you need?"
```

## Build Pipeline

```
Source Files
     │
     ↓
┌─────────────────────────────────────┐
│         npm run build               │
│  ┌────────────────────────────┐    │
│  │   1. astro check           │    │  ← TypeScript validation
│  │   2. astro build           │    │  ← SSG + optimization
│  │      ├── Render .astro     │    │
│  │      ├── Process .tsx      │    │
│  │      ├── Compile CSS       │    │
│  │      ├── Optimize images   │    │
│  │      └── Generate sitemap  │    │
│  └────────────────────────────┘    │
└─────────────────────────────────────┘
     │
     ↓
dist/
├── index.html
├── about/index.html
├── services/index.html
├── contact/index.html
├── portfolio/
│   ├── index.html
│   └── [slug]/index.html
├── es/
│   ├── index.html
│   ├── about/index.html
│   ├── services/index.html
│   ├── contact/index.html
│   └── portfolio/
│       ├── index.html
│       └── [slug]/index.html
├── _astro/
│   ├── [hashed].css
│   └── [hashed].js
└── sitemap-index.xml
```

## Security Model

```
┌─────────────────────────────────────────────────────────────┐
│                     Security Layers                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Transport: HTTPS (GitHub Pages enforced)                   │
│                                                              │
│  Headers (via meta tags):                                   │
│  ├── X-Content-Type-Options: nosniff                  │
│  └── Referrer-Policy: strict-origin-when-cross-origin      │
│                                                              │
│  Form Protection:                                           │
│  ├── Honeypot field (bot trap)                             │
│  ├── Client-side validation                                 │
│  └── Web3Forms server-side filtering                        │
│                                                              │
│  Static Site Benefits:                                      │
│  ├── No database (no SQL injection)                        │
│  ├── No server code (no RCE)                               │
│  └── No user sessions (no session hijacking)               │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```
