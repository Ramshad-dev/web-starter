# AGENTS.md

This repository is a reusable web development starter template. It is not a demo app and not a business-specific product. Keep changes generic, maintainable, and easy to adapt.

## Goals

- Preserve a clean, reusable foundation for future projects.
- Prefer clarity, consistency, and visual quality over novelty.
- Keep the architecture simple and scalable.

## Working Rules

1. **Inspect before changing.** Read relevant files, configs, and docs before editing. Understand existing patterns.
2. **Follow the design system.** Use tokens in `src/styles/index.css`, Tailwind utilities, and existing component patterns. Do not introduce ad-hoc colors, spacing, or one-off UI styles without reason.
3. **Reuse existing components.** Check `src/components/ui`, `src/components/common`, and `src/components/layout` before creating new primitives.
4. **Avoid unnecessary dependencies.** Add packages only when they provide clear value and fit the stack. Prefer built-in or existing solutions.
5. **Prioritize visual quality.** Maintain strong hierarchy, spacing, alignment, and responsive behavior. Avoid generic AI-looking layouts, excessive gradients, and decorative noise.
6. **Maintain responsive layouts.** Test mobile and desktop behavior. Avoid horizontal overflow and cramped touch targets.
7. **Follow TypeScript best practices.** Keep strict typing, avoid unnecessary `any`, type component props and hooks clearly, and prefer explicit, readable types.
8. **Use Playwright for browser verification.** For UI changes, run relevant e2e tests and add/update tests when behavior changes.
9. **Check console errors and broken interactions.** Verify keyboard/focus behavior, dialogs, forms, navigation, and responsive layout.
10. **Do not replace working implementations unnecessarily.** Make targeted changes. Preserve useful structure and avoid churn.
11. **Explain significant architectural decisions.** Document why a non-obvious choice was made in code comments, docs, or the final report.

## Project Structure

```text
src/
  app/                 # App entry composition and providers
    App.tsx
    providers/
  components/
    ui/                # shadcn/ui primitives
    layout/            # App shell and layout components
    common/            # Reusable shared components
  features/            # Feature modules; reference page lives here
  hooks/               # Shared hooks
  lib/                 # Utilities, theme, shared helpers
  styles/              # Global styles and design tokens
  types/               # Shared TypeScript types
  assets/              # Static imported assets
  main.tsx
tests/
  e2e/                 # Playwright tests
docs/                  # Project documentation
public/                # Public static files
```

## Design System Rules

- Design tokens live in `src/styles/index.css` as CSS variables.
- Use semantic color tokens (`background`, `foreground`, `primary`, `muted`, etc.), not raw palette values in components.
- Use the typography scale and spacing rhythm consistently.
- Ensure all interactive elements have visible hover, focus, active, and disabled states.
- Animations must be subtle and respect `prefers-reduced-motion`.
- Keep the design system reference page at `src/features/design-system/reference-page.tsx` clearly separated from application entry logic.

## Development Workflow

1. **Understand requirements.** Clarify the task, constraints, and expected outcome.
2. **Inspect the project.** Review relevant files, scripts, configs, and docs.
3. **Plan architecture.** Choose the smallest clean change that fits the existing structure.
4. **Establish visual direction.** For UI work, confirm tokens, spacing, typography, and component reuse before coding.
5. **Implement components and functionality.** Keep code modular, typed, and consistent.
6. **Run linting and type checks.** Fix issues before claiming completion.
7. **Build the application.** Ensure production build succeeds.
8. **Run Playwright tests.** Execute browser tests for affected flows; add coverage when needed.
9. **Fix detected issues.** Resolve regressions, console errors, and accessibility/interaction problems.
10. **Report completed work and known limitations.** Be specific about what was changed, verified, and any remaining risks.

## Commands

- `npm run dev` - start development server
- `npm run build` - typecheck/build production bundle
- `npm run preview` - preview production build
- `npm run lint` - run ESLint
- `npm run typecheck` - run TypeScript checks
- `npm run test:e2e` - run Playwright tests
- `npm run test:e2e:headed` - run Playwright headed

## Verification Checklist

Before finishing substantial changes:

- [ ] Code follows existing structure and naming.
- [ ] No unnecessary dependencies added.
- [ ] TypeScript passes with strict settings.
- [ ] ESLint passes.
- [ ] Production build passes.
- [ ] Relevant Playwright tests pass.
- [ ] No obvious console errors or broken interactions.
- [ ] Responsive layout checked at mobile and desktop widths.
- [ ] Docs updated if behavior/setup changed.
