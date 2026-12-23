# Design Tokens Reference

Tokens live in `src/styles/global.css`. See [ADR 0011](./decisions/0011-fraction-redesign.md) for the reasoning.

## Palettes

Every colour on the site comes from three variables:

| Variable | Usage                                 |
| -------- | ------------------------------------- |
| `--bg`   | Page or section background            |
| `--pie`  | Slices, plates, markers               |
| `--ink`  | Text, buttons, the handle on the dial |

`data-eighths` (on `<html>` or on a section) picks the palette, `data-theme` picks its light or dark version through `light-dark()`.

| Eighths | Meaning                | Light `bg` / `pie` / `ink`        | Dark `bg` / `pie` / `ink`         |
| ------- | ---------------------- | --------------------------------- | --------------------------------- |
| 0       | None                   | `#d9e2de` / `#5d716a` / `#1a2925` | `#18211f` / `#9db3ab` / `#e8f0ed` |
| 1       | Technical consulting   | `#b5dcff` / `#1339d6` / `#0a1a55` | `#0a1440` / `#7db8ff` / `#e4f0ff` |
| 2       | AI for teams           | `#ffa45c` / `#7a1f00` / `#3a0f00` | `#331200` / `#ff9a4d` / `#ffeddf` |
| 3–4     | Engineering management | `#ffbdd4` / `#d81f2a` / `#4d0613` | `#38040f` / `#ff8fb5` / `#ffe6ee` |
| 5–7     | Fractional CTO         | `#ffd02e` / `#0b7a43` / `#06301b` | `#06251a` / `#ffd02e` / `#fbffe8` |
| 8       | A full-time CTO        | `#0b7a43` / `#ffd02e` / `#fbffe8` | `#0a4a2b` / `#ffd02e` / `#fbffe8` |

`--ink` must reach 7:1 and `--pie` 3:1 against `--bg`. `tests/fraction.spec.ts` checks every palette in both themes. Do not use `--pie` for small text.

### Derived

| Name                        | Definition                                                           |
| --------------------------- | -------------------------------------------------------------------- |
| `--plate`                   | `--pie` at 18%, the empty part of a pie                              |
| `.inked`                    | A flipped section: `--ink` background in light mode, `--pie` in dark |
| `--color-background`        | `--bg`, for Tailwind utilities (`bg-background`)                     |
| `--color-foreground`        | `--ink` (`text-foreground`)                                          |
| `--color-foreground-subtle` | `--ink` at 72%, for placeholders                                     |
| `--color-background-subtle` | `--ink` at 9%, for inputs                                            |
| `--color-primary`           | `--pie`                                                              |

The Tailwind tokens are declared with `@theme inline`, so they follow the palette of the section they are used in.

## Typography

Gabarito (variable, self-hosted) for everything. Headings are weight 800 with tight tracking (`-0.035em`) and a line height just under 1. Sizes are fluid `clamp()` values set on `body`, `h1`, `h2` and `h3`.

## Layout and motion

| Token      | Value                            | Usage                              |
| ---------- | -------------------------------- | ---------------------------------- |
| `--gutter` | `clamp(1.25rem, 4vw, 4rem)`      | Side padding of every section      |
| `--spring` | `cubic-bezier(0.3, 1.8, 0.5, 1)` | Small, playful responses to a hand |
| `--settle` | `cubic-bezier(0.2, 0.9, 0.2, 1)` | Things arriving and coming to rest |
| `--fill`   | `0`–`1`, animatable              | How full a `.disc` is              |

Animations are switched off under `prefers-reduced-motion`.

## Shared classes

`.band` (section padding), `.page-top` (first section of an inner page), `.lead`, `.button`, `.link`, `.disc` (a plate filled up to `--fill`), `.prose` (case studies).
