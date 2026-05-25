# Commerce ERP + Marketplace

Turborepo monorepo: modular marketplace with plugin-based seller shops.

| App | Stack | Port |
|-----|-------|------|
| [apps/web](./apps/web) | Next.js 15 | 3000 |
| [apps/api](./apps/api) | NestJS + Prisma + PostgreSQL | 4000 |

## Documentation (start here)

**Single source of truth:** [`docs/`](./docs/)

| For… | Read |
|------|------|
| AI agents / onboarding | [`docs/AGENT_CONTEXT.md`](./docs/AGENT_CONTEXT.md) |
| System design | [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) |
| API reference | [`docs/API_CONTRACTS.md`](./docs/API_CONTRACTS.md) |
| Database | [`docs/DATABASE_SCHEMA.md`](./docs/DATABASE_SCHEMA.md) |
| Plugins | [`docs/MODULE_SYSTEM.md`](./docs/MODULE_SYSTEM.md) |

## Quick start

```bash
npm install
docker compose up -d postgres redis
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
npm run db:generate
npm run db:push -w @commerce/api
npm run db:seed -w @commerce/api
npm run dev
```

- Web: http://localhost:3000  
- API: http://localhost:4000/api/v1  
- Swagger: http://localhost:4000/api/docs  

**Demo:** `seller@demo.com` / `demo123`

## Scripts

```bash
npm run dev          # web + api
npm run build        # production build all
npm run db:seed      # demo data
```

See [docs/AGENT_CONTEXT.md](./docs/AGENT_CONTEXT.md) for architecture rules and agent workflows.
