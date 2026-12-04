# Features

Add application-specific feature modules here.

Guidelines:
- Keep feature logic close to the feature (`components`, `hooks`, `types`, `api` as needed).
- Reuse shared primitives from `src/components/ui` and shared utilities from `src/lib`.
- Avoid importing deeply across unrelated features; lift shared concerns into `common`, `lib`, or `hooks`.
