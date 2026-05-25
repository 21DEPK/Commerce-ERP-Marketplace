# Roadmap

Prioritized evolution of Commerce ERP + Marketplace.  
Aligns with [DECISIONS.md](./DECISIONS.md) and [AGENT_CONTEXT.md](./AGENT_CONTEXT.md).

## Phase 0 — Done (foundation)

- [x] Turborepo: `apps/web`, `apps/api`, `packages/shared-types`
- [x] NestJS API: auth, shops, products, orders, inventory, plugins, uploads, audit
- [x] Prisma schema + seed (demo users, fruit-shop, sample product)
- [x] Next.js refactor: Axios + refresh, React Query, Zustand, plugin renderer
- [x] Fruit shop plugin (FE + API registry)
- [x] Docker Compose (postgres, redis, api, web)
- [x] Documentation SSOT (`docs/`)

## Phase 1 — Core commerce (next)

| Item | Priority | Notes |
|------|----------|-------|
| Customer order creation API | P0 | `POST` orders + cart validation + stock decrement |
| Customer storefront routes | P1 | Browse products outside dashboard |
| Sync `installedPlugins` from API on login | P1 | Replace hardcoded Zustand defaults |
| E2E tests (Playwright + API) | P1 | Login → create product → order flow |
| CI pipeline (Turbo + lint + build) | P1 | GitHub Actions |
| Prisma migrations (replace `db push` only) | P2 | Production migration workflow |

## Phase 2 — Second plugin + ERP hooks

| Item | Priority | Notes |
|------|----------|-------|
| Juice shop plugin (template copy of fruit-shop) | P1 | Prove dual-registry scalability |
| BullMQ: order confirmation email | P2 | `queue/order-queue.processor.ts` |
| ERP inventory sync job | P2 | Push/pull stock via adapter interface |
| Webhook outbound on order status | P3 | Config per shop |

## Phase 3 — Platform hardening

| Item | Priority | Notes |
|------|----------|-------|
| Rate limiting + API keys for integrations | P2 | |
| Plugin config JSON schema per plugin | P2 | Validate `ShopPlugin.config` |
| Admin dashboard (users, shops, audit) | P2 | FE routes under admin role |
| File upload CDN / S3 adapter | P3 | Replace local `UPLOAD_DIR` |
| Multi-shop per seller | P3 | ADR-010 revisit |

## Phase 4 — Scale & ops

| Item | Priority | Notes |
|------|----------|-------|
| Kubernetes manifests | P3 | |
| Observability (OpenTelemetry) | P3 | |
| Plugin marketplace billing | P4 | |

## Plugin backlog (verticals)

| Plugin ID | Category | Status |
|-----------|----------|--------|
| `fruit-shop` | food | **Live** (reference) |
| `juice-shop` | food | Planned |
| `cake-shop` | food | Planned |
| `ghee-shop` | dairy | Planned |

## Documentation debt

- [ ] OpenAPI export from Swagger committed to `docs/openapi.json` (optional)
- [ ] Sequence diagram for customer checkout (when built)
- [ ] Runbook for production deploy

## How to update this file

When completing a roadmap item:

1. Move checkbox to done with PR link or version.
2. If architecture changed, update `AGENT_CONTEXT.md` + relevant topic doc.
3. Add ADR to `DECISIONS.md` if the approach was non-obvious.
