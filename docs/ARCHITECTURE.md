# Architecture

High-level system design for Commerce ERP + Marketplace.

## System context

```mermaid
flowchart LR
  subgraph client [Browser]
    Web[apps/web Next.js]
  end
  subgraph server [Backend]
    API[apps/api NestJS]
    PG[(PostgreSQL)]
    Redis[(Redis)]
    Bull[BullMQ Workers]
  end
  Web -->|REST JSON /api/v1| API
  API --> PG
  API --> Redis
  Redis --> Bull
```

**Why split FE/BE:** Marketplace rules (inventory, orders, plugins) belong in one auditable backend; the frontend stays thin so multiple clients (mobile, ERP) can share the same API later.

## Monorepo boundaries

| Package/App | Responsibility | Must NOT contain |
|-------------|----------------|------------------|
| `apps/web` | Rendering, routing, form UX, client state | DB access, password hashing, order calculation |
| `apps/api` | Validation, persistence, RBAC, jobs | React components |
| `packages/shared-types` | DTOs and domain interfaces | Runtime code |
| `packages/ui` | (Future) shared presentational components | Business logic |

## Backend architecture (NestJS)

### Module layout

```
apps/api/src/
├── main.ts              # Global prefix api/v1, CORS, pipes, Swagger
├── app.module.ts        # Composition root
├── common/              # Cross-cutting: guards, filters, interceptors
├── prisma/              # Global PrismaService
└── modules/
    ├── auth/            # JWT + refresh rotation
    ├── shops/           # Shop lifecycle + plugin install
    ├── products/        # Module-scoped catalog
    ├── orders/          # Fulfillment status
    ├── inventory/       # Stock adjustments
    ├── plugins/         # Catalog + registry seed
    ├── uploads/         # File storage
    ├── audit/           # Admin audit trail
    └── queue/           # BullMQ (orders queue placeholder)
```

### Request pipeline

1. **ValidationPipe** — DTOs with `class-validator` (whitelist unknown fields).
2. **JwtAuthGuard** — optional per route; loads `request.user`.
3. **RolesGuard** — checks `@Roles()` metadata.
4. **Controller** — delegates to service.
5. **TransformInterceptor** — wraps success as `{ success: true, data }`.
6. **HttpExceptionFilter** — uniform error JSON.

### Domain model (conceptual)

- **User** may own **one Shop** (seller).
- **Shop** installs **Plugins** via **ShopPlugin** (config JSON).
- **Product** / **Order** are scoped by `(shopId, moduleId)` where `moduleId` = plugin id (e.g. `fruit-shop`).
- **InventoryLog** records stock deltas (append-only).

## Frontend architecture (Next.js)

### Layering

```
app/           → routes & layouts only
auth/          → session store, guards, auth API calls
core/api/      → Axios client, endpoints, domain services
core/module-loader/ → plugin resolution + Zustand installed list
modules/<plugin>/   → plugin pages + plugin API services
plugins/       → static UI plugin registry (menus, routes)
dashboard/     → shell, sidebar, navigation merge
shared/        → ConfigForm, DataTable, UI primitives
types/         → re-export shared-types + web.types.d.ts
```

### Rendering strategy

- **Server Components** where possible for static shells; **Client Components** for auth, tables, forms, plugin pages.
- **Hydration safety:** Zustand persist gated via `useStoreHydrated()` before showing nav/auth-dependent UI (avoids SSR/client mismatch).

### Data fetching pattern

```typescript
// Typical plugin page
useQuery({
  queryKey: queryKeys.products.list(shopId, moduleId, params),
  queryFn: () => fruitProductsService.list(shopId, params),
});
```

Services live next to the module (`modules/fruit-shop/api/*.service.ts`) and call `apiClient` with paths from `core/api/endpoints.ts`.

## Authentication flow

```mermaid
sequenceDiagram
  participant W as apps/web
  participant A as apps/api
  participant DB as PostgreSQL

  W->>A: POST /auth/login
  A->>DB: verify bcrypt hash
  A->>DB: insert RefreshToken
  A-->>W: accessToken + refreshToken
  W->>W: Zustand persist + mp_token cookie

  W->>A: GET /products (Bearer access)
  A-->>W: 401 expired
  W->>A: POST /auth/refresh { refreshToken }
  A->>DB: validate + rotate token
  A-->>W: new token pair
  W->>A: retry GET /products
```

**Why cookie + Bearer:** Middleware can protect routes before React loads (`mp_token`); Axios uses Bearer for API calls.

## Plugin system (summary)

Dual registry — see [MODULE_SYSTEM.md](./MODULE_SYSTEM.md).

| Side | Registry | Holds |
|------|----------|-------|
| API | `PluginRegistryService` | Catalog metadata, DB seed |
| Web | `plugins/registry.ts` + `module-loader` | React routes, menus, icons |

Installing a plugin is a **server action** (`ShopPlugin` row); the UI updates `installedPluginIds` in Zustand after success.

## Config-driven UI

- **ConfigForm** + `FormFieldConfig[]` + Zod — rapid CRUD modals without per-field boilerplate.
- **DataTable** — column config + search/pagination hooks.
- Schemas for **display/UX** on web; **class-validator DTOs** on API are authoritative.

## Infrastructure

| Service | Purpose |
|---------|---------|
| PostgreSQL | Primary datastore (Prisma) |
| Redis | BullMQ connection |
| Docker Compose | Local postgres + redis + optional api/web images |

## Observability & API docs

- Swagger UI: `http://localhost:4000/api/docs`
- Audit trail: `GET /api/v1/audit` (admin only)

## Extension points

1. New plugin module (vertical)
2. BullMQ jobs (ERP sync, email, webhooks) in `queue/`
3. Extract UI to `packages/ui` for reuse
4. Customer checkout flow (orders API create)
