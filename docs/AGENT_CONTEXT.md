# AGENT_CONTEXT — Project Brain (Single Source of Truth)

> **For AI agents:** Read this file fully before changing code. Use linked docs for depth. Do not rescan the whole repo unless this doc is stale or your task is exploratory.

## What this project is

**Commerce ERP + Marketplace** is a multi-tenant-style marketplace where **sellers** run shops with **installable vertical plugins** (fruit shop today; juice, cakes, ghee later). A **NestJS API** owns all business logic; **Next.js** is a pure UI client.

| Layer | Location | Role |
|-------|----------|------|
| Frontend | `apps/web` | UI, routing, forms, client state — **no business DB** |
| Backend | `apps/api` | Auth, RBAC, shops, products, orders, plugins, audit |
| Contracts | `packages/shared-types` | Shared TypeScript types (API + domain) |
| Tooling | Turborepo + npm workspaces | `turbo.json`, root `package.json` |

## Golden rules (do not violate)

1. **No business logic in Next.js** — no Prisma, no server-side domain rules, no `app/api` routes for domain data.
2. **Types for API/domain live in** `packages/shared-types/global.types.d.ts` — import via `@commerce/shared-types`.
3. **UI-only types** (React components, Lucide icons, form layouts) live in `apps/web/src/types/web.types.d.ts`.
4. **Module-scoped data** uses URL pattern: `/shops/:shopId/modules/:moduleId/...` on API; FE under `/dashboard/modules/:slug/...`.
5. **Auth:** JWT access (short) + opaque refresh token in PostgreSQL; FE Axios interceptor refreshes on 401.
6. **Plugins:** Backend registers catalog + install per shop; frontend registers routes/menus/components separately.

## Repo map (one screen)

```text
apps/web/     → Next.js 15 App Router, port 3000
apps/api/     → NestJS 11, Prisma, port 4000, prefix /api/v1
packages/shared-types/  → global.types.d.ts
packages/ts-config/     → shared TS configs
docs/         → YOU ARE HERE (SSOT)
```

## How to run (local)

```bash
npm install
docker compose up -d postgres redis
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
npm run db:generate && npm run db:push -w @commerce/api && npm run db:seed -w @commerce/api
npm run dev   # web :3000 + api :4000
```

**Demo login:** `seller@demo.com` / `demo123` (seed creates shop + fruit-shop + sample product).

## Key workflows (where to look in code)

| Workflow | Backend | Frontend |
|----------|---------|----------|
| Login | `modules/auth/auth.service.ts` | `auth/stores/auth.store.ts`, `core/api/client.ts` |
| Protect dashboard | JWT guard (API) | `middleware.ts` (cookie), `ProtectedRoute` |
| Create shop | `modules/shops/shops.service.ts` | `app/dashboard/shop/page.tsx` |
| Install plugin | `shops.service.installPlugin` | `app/dashboard/plugins/page.tsx`, `module-store` |
| Product CRUD | `modules/products/*` | `modules/fruit-shop/pages/products-page.tsx` |
| Order status | `modules/orders/*` | `modules/fruit-shop/pages/orders-page.tsx` |
| Dynamic plugin page | N/A (UI only) | `ModuleRenderer` + `app/dashboard/modules/[slug]/[[...path]]` |

## State management split (frontend)

| Concern | Tool | Why |
|---------|------|-----|
| Server data (products, orders) | React Query | Cache, refetch, loading states |
| Auth session, installed plugins | Zustand + persist | Client-only, survives refresh |
| Forms | React Hook Form + Zod | UX validation; **authoritative validation on API** |

## API response shape (always)

```json
{ "success": true, "data": <T> }
```

Errors: `{ "success": false, "data": null, "message": "...", "code": "401" }` — see `API_CONTRACTS.md`.

## Roles & permissions

| Role | Typical capabilities |
|------|----------------------|
| `customer` | Browse (future), place orders |
| `seller` | Own one shop, install plugins, manage products/orders |
| `admin` | Audit logs, elevated access |

FE: `core/permissions/rbac.ts` + `RoleGuard`.  
API: `@Roles()` + `RolesGuard`.

## Adding a new plugin (checklist)

1. API: `apps/api/src/plugins/<name>/` + register in `plugin-registry.service.ts`
2. DB: upsert on boot via `PluginRegistryService.onModuleInit`
3. Web: `apps/web/src/modules/<name>/` + `plugins/registry.ts` + `module-loader/registry.ts`
4. Types: extend `PluginCatalogItem` usage only if new API fields needed
5. Docs: `MODULE_SYSTEM.md`, `API_CONTRACTS.md`, this file if workflow changes

## Common agent tasks → doc routing

| Task | Read first |
|------|------------|
| New REST endpoint | `API_CONTRACTS.md`, `ARCHITECTURE.md` |
| DB migration | `DATABASE_SCHEMA.md` |
| New dashboard page | `FOLDER_STRUCTURE.md`, `MODULE_SYSTEM.md` |
| Auth bug | `ARCHITECTURE.md` (auth section), `API_CONTRACTS.md` |
| Why we chose X | `DECISIONS.md` |
| What's next | `ROADMAP.md` |

## Stale doc detection

If you find **code contradicting docs**, trust code for behavior but **update docs in the same change**. Flag in PR: `docs: sync <topic>`.

## Related legacy files

- Root `MIGRATION.md` — historical monorepo migration notes (still useful)
- `apps/web/ARCHITECTURE.md` — **deprecated**; use `docs/ARCHITECTURE.md`
