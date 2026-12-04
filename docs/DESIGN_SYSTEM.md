# Design System

This template uses a token-driven design system built on Tailwind CSS v4, CSS variables, and shadcn/ui-style primitives. The goal is a reusable, neutral foundation that can support dashboards, landing pages, admin tools, and general web apps.

## Principles

- **Semantic tokens first.** Components use semantic color tokens, not hardcoded palette values.
- **Consistency over decoration.** Reuse spacing, radius, shadows, and typography patterns.
- **Accessible by default.** Visible focus states, labels, keyboard support, and sensible contrast.
- **Composable primitives.** Small UI primitives in `src/components/ui`, composed into layout/common/feature components.
- **Subtle motion.** Animation should clarify state changes and respect `prefers-reduced-motion`.

## Token Source of Truth

Design tokens are defined in `src/styles/index.css`.

### Color tokens

| Token | Purpose |
|---|---|
| `--background` / `--foreground` | Base app surface and text |
| `--card` / `--card-foreground` | Card surfaces |
| `--popover` / `--popover-foreground` | Overlays/popovers/dialog surfaces |
| `--primary` / `--primary-foreground` | Primary actions and emphasis |
| `--secondary` / `--secondary-foreground` | Secondary surfaces/actions |
| `--muted` / `--muted-foreground` | Subdued surfaces and supporting text |
| `--accent` / `--accent-foreground` | Hover/active accent surfaces |
| `--destructive` / `--destructive-foreground` | Dangerous actions/errors |
| `--border` / `--input` / `--ring` | Borders, inputs, focus ring |
| `--chart-*` | Data visualization palette |

Light and dark values are defined in `:root` and `.dark`.

### Radius tokens

- `--radius` base value
- Derived: `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl`

Use rounded corners consistently; avoid mixing arbitrary radii in feature code.

### Shadow tokens

- `--shadow-xs`, `--shadow-sm`, `--shadow-md`, `--shadow-lg`

Use shadows sparingly to establish elevation (cards, overlays), not decoration.

### Typography

Fonts are loaded in `src/styles/index.css`:

- Sans: `Inter Variable`
- Mono: `JetBrains Mono Variable`

Guidelines:
- Use tight tracking and strong weight for headings.
- Use `text-muted-foreground` for supporting copy.
- Keep body line height comfortable (`leading-6`/`leading-7`).
- Use mono only for code, commands, or technical metadata.

## Layout & Spacing

- Use the `.container-app` utility for page width and horizontal padding.
- Prefer Tailwind spacing scale; avoid arbitrary pixel values unless necessary.
- Section spacing should be consistent (`py-12 sm:py-16` for major sections).
- Maintain clear visual hierarchy with whitespace before adding borders/dividers.

## Responsive Breakpoints

Use Tailwind defaults:

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

Design mobile-first. Check for overflow, wrapping, tap target size, and readable line lengths.

## Component Conventions

### UI primitives (`src/components/ui`)

- Built with Radix + Tailwind + `cva` where variants are needed.
- Use `cn()` from `src/lib/utils.ts` for class merging.
- Expose predictable props and `className` for composition.
- Keep accessibility behavior from Radix intact.

### Common/layout components

- `src/components/common` for reusable non-primitive building blocks (theme toggle, container).
- `src/components/layout` for page shells/navigation/footers.

### Feature components

- `src/features/*` contains feature-specific composition.
- The design system reference page is `src/features/design-system/reference-page.tsx`.
- Keep it isolated from app bootstrap so it can be removed/replaced easily.

## Interaction States

All interactive controls should define:

- **Hover** - subtle background/border/color shift
- **Focus visible** - clear ring using `--ring`
- **Active** - small feedback where appropriate
- **Disabled** - reduced opacity and disabled pointer/events
- **Loading** - use disabled state/spinner pattern when adding async actions

## Theming

Theme state is managed by `ThemeProvider` in `src/lib/theme.tsx`.

- Supports `light`, `dark`, and `system`
- Persists selection in `localStorage`
- Applies `dark` class and `color-scheme` on `<html>`
- Use `useTheme()`/`src/hooks/use-theme.ts` in components

## Adding New Components

1. Check existing `ui/` components before adding a new one.
2. Prefer shadcn CLI for standard primitives: `pnpm dlx shadcn@latest add <component>`.
3. Adapt generated code to project conventions (tokens, focus, naming, exports).
4. Add example usage to the reference page only if it helps document the system.
5. Add/adjust Playwright tests for interactive behavior.

## Accessibility Checklist

- Semantic HTML elements and landmarks (`header`, `main`, `footer`, `nav`).
- Labels associated with inputs.
- Keyboard reachable interactive elements.
- Visible focus ring on all controls.
- Dialogs trap focus and close via Escape (Radix default).
- Sufficient color contrast in both themes.
- Respect reduced motion preferences.
