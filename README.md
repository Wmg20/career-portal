# career-portal

A cross-platform (iOS / Android / Web / Tablet) app for browsing companies' career pages and curating personal target-company lists.

## Stack

- **Expo** (React Native, managed workflow) — universal app for iOS, Android, web, tablet
- **TypeScript** (strict)
- **pnpm workspaces + Turborepo** — monorepo with cached lint/typecheck/test
- **HeroUI Native** — UI components
- **Axios** — HTTP client
- **ESLint + Prettier + Husky + commitlint** — code quality
- **GitHub Actions** — CI (typecheck, lint, test)

## Layout

```
career-portal/
├── apps/
│   └── mobile/          # Expo app (iOS, Android, Web)
├── packages/            # Shared packages (added as needed)
├── package.json         # Root workspace
├── pnpm-workspace.yaml
├── turbo.json
└── tsconfig.base.json   # Shared TS config (strict)
```

## Scripts

| Command          | Description                            |
| ---------------- | -------------------------------------- |
| `pnpm dev`       | Run dev tasks across workspaces        |
| `pnpm lint`      | Lint all workspaces                    |
| `pnpm typecheck` | TypeScript typecheck across workspaces |
| `pnpm test`      | Run tests across workspaces            |
| `pnpm build`     | Build all workspaces                   |

## Requirements

- Node 22 (see `.nvmrc`)
- pnpm 11+

## Status

Foundation in progress. See commits for step-by-step setup.
