# Development Guide

This document covers day-to-day development, verification, and extension patterns for the starter template.

## Prerequisites

- Node.js 20+ (LTS recommended)
- pnpm via Corepack (`corepack enable`)
- Playwright Chromium browser for e2e tests

## Setup

```bash
corepack enable
pnpm install
cp .env.example .env
pnpm exec playwright install chromium
```

## Common Commands

| Command | Purpose |
|---|---|
| `pnpm dev` | Start Vite dev server |
| `pnpm build` | TypeScript project build + Vite production build |
| `pnpm preview` | Serve the production build locally |
| `pnpm lint` | ESLint check (`--max-warnings=0`) |
| `pnpm lint:fix` | ESLint autofix |
| `pnpm typecheck` | TypeScript no-emit check |
| `pnpm test:e2e` | Playwright tests across configured projects |
| `pnpm test:e2e:headed` | Playwright in headed mode |
| `pnpm test:e2e:ui` | Playwright UI mode |

## Environment Variables

Use `.env.example` as the reference. Only expose client-safe values with the `VITE_` prefix.

Current placeholders:
- `VITE_APP_NAME`
- `VITE_APP_URL`
- `VITE_API_URL`

Never commit real secrets. For sensitive values, use deployment/runtime secret management.

## Architecture Notes

- **`src/app`**: application composition and providers. Keep this thin.
- **`src/components/ui`**: shadcn/ui-style primitives. Prefer reuse over new primitives.
- **`src/components/common`**: shared app-agnostic building blocks.
- **`src/components/layout`**: shells, navigation, page layout.
- **`src/features`**: feature modules. The included design-system reference page is isolated here.
- **`src/lib`**: utilities and shared logic (theme, `cn`, etc.).
- **`src/styles/index.css`**: Tailwind + design tokens.

## Adding shadcn Components

The project includes `components.json` configured for this structure.

```bash
pnpm dlx shadcn@latest add button
```

After adding:
1. Review generated code for token usage and accessibility.
2. Ensure imports use `@/` aliases.
3. Export/use consistently with existing UI primitives.
4. Run `pnpm lint` and `pnpm typecheck`.

## Playwright

Configuration: `playwright.config.ts`

- Test dir: `tests/e2e`
- Projects: `desktop-chromium`, `mobile-chromium`
- Base URL: `http://127.0.0.1:4173`
- Web server: starts Vite dev server automatically

### Writing tests

- Prefer user-facing locators (`getByRole`, `getByLabel`, `getByText`).
- Test behavior, not implementation details.
- Cover navigation, interaction, forms, responsive layout, and basic accessibility.
- Keep tests resilient; avoid brittle selectors.

### Running specific tests

```bash
pnpm test:e2e -- tests/e2e/smoke.spec.ts
pnpm test:e2e -- --project=desktop-chromium
```

## Verification Workflow

Before handing off changes:

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm test:e2e
```

Also manually/automatically check:
- browser console errors
- keyboard navigation and focus visibility
- mobile/desktop layout
- broken links/interactions

## CI Notes

A CI pipeline should run, in order:

1. `pnpm install --frozen-lockfile`
2. `pnpm lint`
3. `pnpm typecheck`
4. `pnpm build`
5. `pnpm exec playwright install --with-deps chromium` (Linux CI)
6. `pnpm test:e2e`

Store Playwright HTML report/artifacts on failure.

## Extending the Template

- **New feature**: create a folder under `src/features/<feature-name>`.
- **New shared hook**: add to `src/hooks` and export clearly.
- **New design token**: add to `src/styles/index.css` in both light and dark themes.
- **Routing**: add a router only when the project needs it; keep the base template simple.
- **API layer**: add a typed client in `src/lib` or feature-specific API module when needed.

## Troubleshooting

- **Playwright browser install fails**: check network/proxy restrictions; document if blocked.
- **Port in use**: Vite/Playwright are configured with non-strict/fixed test port behavior; adjust if needed.
- **Type errors in generated shadcn files**: align with TS strict settings and project aliases.
- **Dark mode flash**: consider adding an early theme script in `index.html` for production apps; current template keeps it simple.
