# Monorepo Migration & Refactor Plan

> **Current SSOT:** See [`docs/`](./docs/) — especially [`docs/AGENT_CONTEXT.md`](./docs/AGENT_CONTEXT.md).  
> This file preserves migration history; prefer `docs/` for ongoing architecture.

## Overview

The existing Next.js app (`FE/`) was **moved and refactored** into a Turborepo monorepo — not rebuilt from scratch.

| Before | After |
|--------|-------|
| `FE/` standalone Next.js + mock API | `apps/web` — pure API consumer |
| Types in `src/global.types.d.ts` | `packages/shared-types/global.types.d.ts` |
| Business logic in mock layer | `apps/api` NestJS + PostgreSQL |

---

## Phase 1 — Monorepo scaffold ✅

- [x] Root `package.json` workspaces + `turbo.json`
- [x] `apps/web` ← moved from `FE/`
- [x] `packages/shared-types`, `ts-config`, `eslint-config`, `ui`
- [x] `apps/api` NestJS backend

## Phase 2 — Frontend refactor ✅

- [x] Remove `src/core/api/mock/*` (no in-process backend)
- [x] Central Axios client with **access + refresh token** interceptors
- [x] Auth store: `setSessionFromTokens` for refresh flow
- [x] Domain services call NestJS REST (`shops`, `products`, `orders`, `plugins`)
- [x] UI/plugin types remain in `apps/web/src/types/web.types.d.ts`
- [x] Domain types imported from `@commerce/shared-types`
- [x] Zustand = client state only; React Query = server state
- [x] No Next.js `app/api` routes (none existed)

## Phase 3 — Shared types ✅

- [x] `packages/shared-types/global.types.d.ts` — API/domain contracts
- [x] `apps/web/src/types/index.ts` — re-exports shared + web types
- [x] `apps/api` imports `@commerce/shared-types`
- [x] Runtime constants (`ROLES`, `PERMISSIONS`) stay in web `core/permissions/constants.ts` with `satisfies` against shared types

## Phase 4 — Backend ✅

- [x] NestJS modules: Auth, Shops, Products, Orders, Inventory, Plugins, Uploads, Audit
- [x] Prisma schema (PostgreSQL)
- [x] JWT access + refresh tokens (DB-stored refresh)
- [x] RBAC guards (`RolesGuard`, `@Roles()`)
- [x] Plugin registry + fruit-shop builtin plugin
- [x] BullMQ order queue processor (Redis)
- [x] Audit logging
- [x] File upload endpoint
- [x] Swagger at `/api/docs`
- [x] Docker Compose (postgres, redis, api, web)

---

## Folder structure

```text
commerce-marketplace/
├── apps/
│   ├── web/                 # Next.js (refactored frontend)
│   │   └── src/
│   │       ├── app/         # Routes only
│   │       ├── auth/        # Client auth + guards
│   │       ├── core/api/    # Axios + service layer → NestJS
│   │       ├── modules/     # fruit-shop UI plugins
│   │       └── types/       # web.types.d.ts + barrel
│   └── api/                 # NestJS backend
│       ├── prisma/
│       └── src/modules/
├── packages/
│   ├── shared-types/global.types.d.ts
│   ├── ts-config/
│   ├── eslint-config/
│   └── ui/
├── docker-compose.yml
├── turbo.json
└── MIGRATION.md
```

---

## Auth flow

```mermaid
sequenceDiagram
  participant Web as apps/web
  participant API as apps/api
  participant DB as PostgreSQL

  Web->>API: POST /auth/login
  API->>DB: validate user + issue tokens
  API-->>Web: accessToken + refreshToken
  Web->>Web: Zustand persist + cookie

  Web->>API: GET /shops/.../products (Bearer access)
  API-->>Web: 401 expired
  Web->>API: POST /auth/refresh
  API-->>Web: new tokens
  Web->>API: retry original request
```

---

## Plugin workflow

1. **Backend** registers plugins in `PluginRegistryService` (`apps/api/src/plugins/`)
2. **DB** `Plugin` + `ShopPlugin` tables track installs per shop
3. **Frontend** `plugins/registry.ts` maps plugin IDs → React routes/menus (UI only)
4. Install: `POST /shops/:id/plugins/install` → updates `useModuleStore` installed IDs
5. Dynamic pages: `/dashboard/modules/[moduleSlug]/[[...path]]` → `ModuleRenderer`

**Adding juice-shop:**

1. `apps/api/src/plugins/juice-shop/juice-shop.plugin.ts`
2. Register in `plugin-registry.service.ts`
3. `apps/web/src/modules/juice-shop/` + `plugins/registry.ts`

---

## Local development

```bash
# 1. Install
npm install

# 2. Start infra
npm run docker:up

# 3. API env
cp apps/api/.env.example apps/api/.env

# 4. DB
npm run db:generate
npm run db:push -w @commerce/api
npm run db:seed -w @commerce/api

# 5. Run all
npm run dev
```

- Web: http://localhost:3000
- API: http://localhost:4000/api/v1
- Swagger: http://localhost:4000/api/docs

**Demo:** `seller@demo.com` / `demo123`

---

## Environment

| App | Variable | Default |
|-----|----------|---------|
| web | `NEXT_PUBLIC_API_URL` | `http://localhost:4000/api/v1` |
| api | `DATABASE_URL` | postgres connection string |
| api | `REDIS_URL` | `redis://localhost:6379` |
| api | `JWT_ACCESS_SECRET` | required in prod |
| api | `JWT_REFRESH_SECRET` | required in prod |

---

## Remaining / optional next steps

- [ ] E2E tests (Playwright + API integration)
- [ ] Extract shared UI primitives into `packages/ui` from web
- [ ] CI pipeline in Turborepo (GitHub Actions)
- [ ] Customer order creation flow on API
- [ ] ERP sync via BullMQ jobs
- [ ] Production K8s manifests
