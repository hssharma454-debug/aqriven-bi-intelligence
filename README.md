# AQRIVEN BI Intelligence

Business intelligence SaaS for small and medium businesses, by AQRIVEN Technologies.

> **Status: v0.1 foundation, not a finished product.**

## What exists
- Project config (Next.js 14, TypeScript, Tailwind, Prisma, Vitest)
- Full PostgreSQL schema (`prisma/schema.prisma`)
- Money helpers (integer minor units, 6 currencies)
- Date-range presets and previous-period logic
- Finance engine (revenue, COGS, gross/net profit, margins, AOV) with unit tests
- Placeholder home page

## Not built yet
Authentication, dashboard UI, sales/expense/inventory/customer screens, reports,
insights engine, CSV import/export, seed data, migrations, deployment.

## Cloud testing (free, Android-friendly)
Use **GitHub Codespaces** (free monthly hours) in Chrome with "Desktop site" on.
Private testing: create a **private** repo, upload this project, then Code > Codespaces > Create.
The included `.devcontainer` installs Node 22 and dependencies automatically.

1. In the Codespace terminal run `npm install` (if it has not run already).
2. Run `npm test`, then `npm run typecheck`, then `npm run lint`, then `npm run build`.
   Or all at once: `npm run check`.
3. Run `npm run dev` and open the forwarded port 3000.

### Database (only needed for features that are not built yet)
Current code needs no database to test, build or run. When sign-in and data screens
arrive: create a free project at neon.tech, copy its connection string into `.env` as
`DATABASE_URL` (copy `.env.example` first), then run `npx prisma migrate dev --name init`.
Never commit `.env`.

## Limitations
- Date ranges use UTC, not the business timezone.
- Refunds do not reverse COGS or restock.
- No migrations committed yet (run `npx prisma migrate dev --name init`).

## Security
Secrets live in `.env` (git-ignored). Never commit real credentials.
