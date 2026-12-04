# Web Starter Template

A reusable, production-minded starter template for React web applications. It provides a clean foundation with TypeScript, Vite, Tailwind CSS, shadcn/ui-style primitives, a token-based design system, and Playwright browser tests.

This repository is intentionally **not** a business app or demo product. It includes a small design-system reference page that can be removed or replaced when starting a real project.

## Stack

- **React 19** - UI library
- **TypeScript** - strict static typing
- **Vite** - fast dev server and build tooling
- **Tailwind CSS v4** - utility-first styling with CSS variable tokens
- **shadcn/ui + Radix UI** - accessible, composable component primitives
- **Lucide React** - icons
- **Framer Motion** - subtle motion where useful
- **Playwright** - browser/e2e testing
- **npm run** - package management

## Quick Start

### Prerequisites

- Node.js 20+ (recommended: latest LTS)
- npm (bundled with Node.js)

### Install

```bash
npm install
```

### Configure environment

```bash
cp .env.example .env
```

`.env.example` includes optional app metadata variables. No secrets are required for the base template.

### Start development

```bash
npm run dev
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Run TypeScript project build and create production bundle |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint with zero warnings allowed |
| `npm run lint:fix` | Run ESLint autofix |
| `npm run typecheck` | Run TypeScript checks (`tsc -b --noEmit`) |
| `npm run test` | Alias for Playwright e2e tests |
| `npm run test:e2e` | Run Playwright tests (desktop + mobile Chromium) |
| `npm run test:e2e:ui` | Run Playwright UI mode |
| `npm run test:e2e:headed` | Run Playwright in headed mode |

## Project Structure

```text
.
├── docs/
│   ├── DESIGN_SYSTEM.md
│   └── DEVELOPMENT.md
├── public/
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   └── providers/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   └── ui/
│   ├── features/
│   │   └── design-system/
│   ├── hooks/
│   ├── lib/
│   ├── styles/
│   ├── types/
│   └── main.tsx
├── tests/
│   └── e2e/
├── AGENTS.md
├── components.json
├── eslint.config.js
├── playwright.config.ts
├── tsconfig*.json
└── vite.config.ts
```

## Design System

The design system uses CSS variables in `src/styles/index.css` as the source of truth for theme tokens. Tailwind utilities map to these tokens, and UI primitives consume them through shadcn/ui-style components.

Includes:
- Light/dark theme support (`ThemeProvider`, `ThemeToggle`)
- Semantic color tokens
- Typography and spacing defaults
- Radius and shadow tokens
- Accessible focus states
- Reusable UI primitives (button, input, card, dialog, tabs, etc.)

See [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md).

## Adding shadcn Components

This template is configured for shadcn/ui (`components.json`) with aliases:

- `@/components/ui`
- `@/lib/utils`
- `@/hooks`

To add components with the shadcn CLI:

```bash
npx shadcn@latest add <component>
```

Prefer adding only components you need. After generation, review the output for:
- token usage (no hardcoded colors)
- accessibility/focus states
- consistency with existing component patterns
- lint/typecheck compatibility

## Playwright Testing

Playwright is configured in `playwright.config.ts` with:
- Chromium desktop project (`Desktop Chrome`)
- Chromium mobile project (`Pixel 5`)
- Local dev server startup on port `4173`
- HTML/list reporters

Tests live in `tests/e2e/`.

Run:

```bash
npx playwright install chromium
npm run test:e2e
```

> In restricted environments, browser download may fail. Document the limitation; do not claim tests passed.

## Starting a New Project From This Template

1. Copy/clone the template.
2. Rename package/app metadata (`package.json`, `index.html`, `.env.example`).
3. Replace `src/features/design-system/reference-page.tsx` with your app feature(s).
4. Keep `src/components/ui`, layout, theme, and tokens as the foundation.
5. Update docs and tests for your product behavior.

## Documentation

- [AGENTS.md](./AGENTS.md) - instructions for coding agents
- [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md) - tokens, conventions, component guidance
- [docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md) - development workflow and verification
