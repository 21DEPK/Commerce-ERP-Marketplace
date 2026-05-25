# Folder Structure

Monorepo layout and **what belongs where**.  
Root: `Commerce ERP + Marketplace/`

---

## Top level

```text
├── apps/                 # Deployable applications
├── packages/             # Shared libraries (no runtime servers)
├── docs/                 # SSOT documentation (read AGENT_CONTEXT.md first)
├── docker-compose.yml    # Local infra + optional full stack
├── turbo.json            # Turborepo task graph
├── package.json          # Workspaces root scripts
└── MIGRATION.md          # Historical migration notes (see docs/ for current)
```

---

## `apps/web` — Next.js frontend

**Purpose:** UI only. Consumes `http://localhost:4000/api/v1`.

```text
apps/web/src/
├── app/                      # App Router — routes ONLY
│   ├── (auth)/               # login, register (public layout)
│   ├── dashboard/            # protected seller/admin area
│   │   └── modules/[moduleSlug]/[[...path]]/  # dynamic plugins
│   ├── layout.tsx            # root + AppProviders
│   ├── middleware.ts         # cookie gate for /dashboard
│   └── globals.css
├── auth/
│   ├── stores/auth.store.ts       # Zustand session + persist
│   ├── services/auth.service.ts   # login, refresh, me
│   ├── providers/auth-provider.tsx
│   ├── guards/                    # ProtectedRoute, RoleGuard
│   └── hooks/use-auth.ts
├── core/
│   ├── api/
│   │   ├── client.ts              # Axios + refresh interceptor
│   │   ├── endpoints.ts           # path constants
│   │   └── services/              # shops, plugins (cross-cutting)
│   ├── config/app.config.ts       # API URL, cookie names
│   ├── module-loader/             # plugin lazy load + Zustand
│   └── permissions/               # ROLES, PERMISSIONS, rbac.ts
├── dashboard/
│   ├── components/                # shell, sidebar, header
│   ├── config/navigation.ts       # core nav items
│   └── hooks/use-navigation.ts    # merge plugin menus
├── modules/
│   └── fruit-shop/                # one folder per plugin vertical
├── plugins/
│   └── registry.ts                # UI plugin catalog
├── shared/
│   ├── components/                # ConfigForm, DataTable, ui/*
│   ├── hooks/use-store-hydrated.ts
│   └── providers/app-providers.tsx
└── types/
    ├── index.ts                   # export shared + web types
    └── web.types.d.ts             # React-specific types
```

### Placement rules (web)

| You need… | Put it in… |
|-----------|------------|
| New page route | `app/.../page.tsx` (thin) + module `pages/` |
| API call | `core/api/services/` or `modules/<plugin>/api/` |
| Reusable button | `shared/components/ui/` |
| Plugin screen | `modules/<plugin>/pages/` |
| Shared DTO type | `packages/shared-types` — **not** web |

---

## `apps/api` — NestJS backend

**Purpose:** Business logic, persistence, auth, jobs.

```text
apps/api/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   ├── common/
│   │   ├── decorators/       # @Roles, @CurrentUser
│   │   ├── guards/           # JwtAuthGuard, RolesGuard
│   │   ├── filters/          # HttpExceptionFilter
│   │   ├── interceptors/     # TransformInterceptor
│   │   └── utils/map-entities.ts
│   ├── prisma/               # PrismaModule
│   ├── modules/              # feature modules (see below)
│   └── plugins/              # builtin plugin definitions (not Nest modules)
│       └── fruit-shop/
└── uploads/                  # runtime upload dir (gitignored)
```

### Feature modules (`src/modules/`)

| Folder | Responsibility |
|--------|----------------|
| `auth/` | Register, login, refresh, me, logout |
| `shops/` | Shop CRUD, plugin install/uninstall |
| `products/` | Module-scoped product CRUD |
| `orders/` | List orders, update status |
| `inventory/` | Stock adjust + log |
| `plugins/` | Catalog endpoint + registry service |
| `uploads/` | Multipart file upload |
| `audit/` | Audit log write (internal) + admin list |
| `queue/` | BullMQ processors |

### Placement rules (api)

| You need… | Put it in… |
|-----------|------------|
| New REST resource | `modules/<feature>/` controller + service + dto |
| DB access | Inject `PrismaService` in service — not controller |
| Cross-cutting guard | `common/guards/` |
| Plugin catalog metadata | `src/plugins/<name>/` + registry service |
| Shared response type | `packages/shared-types` |

---

## `packages/`

### `shared-types/`

| File | Role |
|------|------|
| `global.types.d.ts` | **All API/domain interfaces** |
| `src/index.ts` | `export type *` barrel |

### `ts-config/`

`base.json`, `nextjs.json`, `nestjs.json` — extended by apps.

### `eslint-config/`

Shared flat ESLint config for Next apps.

### `ui/`

Placeholder for future shared components (`@commerce/ui`).  
**Today:** components live in `apps/web/src/shared/`.

---

## Import aliases

| Alias | Resolves to |
|-------|-------------|
| `@/*` | `apps/web/src/*` |
| `@commerce/shared-types` | `packages/shared-types/global.types.d.ts` |

API `tsconfig` maps `@commerce/shared-types` to the same file.

---

## Files you should rarely touch

| File | Why careful |
|------|-------------|
| `turbo.json` | Affects CI cache and task DAG |
| `apps/api/src/common/interceptors/transform.interceptor.ts` | Breaks all clients if envelope changes |
| `packages/shared-types/global.types.d.ts` | FE + API compile coupling |

---

## Naming conventions

| Area | Convention |
|------|------------|
| Plugin id | kebab-case: `fruit-shop` |
| Nest files | `*.module.ts`, `*.controller.ts`, `*.service.ts`, `dto/*.dto.ts` |
| FE services | `*.service.ts` (axios wrappers) |
| React pages | `*-page.tsx` in module `pages/` |
| Query keys | `shared/lib/query-keys.ts` factory pattern |

---

## Where **not** to add code

- `apps/web/src/app/api/` — no Next API routes for domain
- `apps/web/src/core/api/mock/` — removed; do not reintroduce
- Duplicate types in module folders — use `@commerce/shared-types`
