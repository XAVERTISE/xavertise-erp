# XAVERTISE ERP — Web Frontend

Frontend experience for XAVERTISE ERP (AGPL-3.0-only).

## Routes

- `/` — public landing page
- `/auth/v2/login` — frontend-only login demonstration (no authentication)
- `/dashboard/profile` — demo dashboard profile (local React state only)

No backend, database, API, authentication or payment integration is included
in these pages yet. All data shown is mock/demo data and is labelled as such.

## Develop

From the repository root (pnpm workspace):

```bash
pnpm install
pnpm --filter web dev
```

## Verify

```bash
pnpm --filter web lint
pnpm --filter web typecheck
pnpm --filter web build
```
