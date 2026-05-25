# Architectural Decisions (ADR-style)

Records **why** we chose patterns — not only what exists.  
Status: **Accepted** unless noted.

---

## ADR-001: Turborepo monorepo with npm workspaces

**Status:** Accepted  
**Context:** Frontend existed standalone; backend added for real marketplace rules.  
**Decision:** Single repo with `apps/web`, `apps/api`, `packages/*`.  
**Why:** Shared types without publish cycle; one `npm run dev`; aligned API/FE releases.  
**Trade-off:** More setup than two repos; Docker builds need workspace-aware Dockerfiles.

---

## ADR-002: NestJS API owns all business logic

**Status:** Accepted  
**Context:** Prior FE used mock API in-process.  
**Decision:** Remove mocks; Next.js is API consumer only.  
**Why:** Single validation source, auditability, future mobile/ERP clients, JWT on server.  
**Consequence:** FE must handle loading/error states; no offline domain logic.

---

## ADR-003: Shared types in `packages/shared-types/global.types.d.ts`

**Status:** Accepted  
**Decision:** One `.d.ts` for domain/API contracts; web-only types in `apps/web/src/types/web.types.d.ts`.  
**Why:** Prevents DTO drift between Prisma services and Axios services; agents have one type file to read.  
**Rule:** API shape change → update `global.types.d.ts` + `API_CONTRACTS.md` together.

---

## ADR-004: JWT access + database-stored refresh tokens

**Status:** Accepted  
**Decision:** Short-lived JWT access; opaque refresh token in `RefreshToken` table with rotation on refresh.  
**Why:** Revocable sessions; refresh not decodable by clients; rotation limits theft window.  
**Alternative rejected:** Long-lived JWT only — cannot revoke without blocklist.

---

## ADR-005: Plugin ID scopes products and orders

**Status:** Accepted  
**Decision:** `moduleId` column on Product/Order equals plugin id (`fruit-shop`, etc.).  
**Why:** One shop runs multiple verticals without separate databases; URLs are predictable.  
**Example:** `GET /shops/{shopId}/modules/fruit-shop/products`

---

## ADR-006: Dual plugin registry (API catalog + FE UI bundle)

**Status:** Accepted  
**Decision:** Backend `PluginCatalogItem` + DB seed; frontend `MarketplacePlugin` with React `component` routes.  
**Why:** Server cannot ship React; UI cannot trust client for install authorization.  
**Cost:** Adding a plugin touches two registries + one module folder (documented in MODULE_SYSTEM.md).

---

## ADR-007: Zustand for client state, React Query for server state

**Status:** Accepted  
**Why:** Persisted auth/installed plugins are client concerns; products/orders are remote cache with invalidation.  
**Anti-pattern:** Putting product lists in Zustand — use React Query.

---

## ADR-008: Axios interceptor for token refresh (single-flight)

**Status:** Accepted  
**Decision:** On 401, one shared `refreshPromise` calls `/auth/refresh`, updates Zustand, retries request.  
**Why:** Avoids refresh stampedes when many queries fail at once.

---

## ADR-009: class-validator on API, Zod on web forms

**Status:** Accepted  
**Why:** NestJS ecosystem standard on server; Zod integrates with React Hook Form on client.  
**Rule:** Never assume Zod on FE is sufficient — API must reject invalid payloads.

---

## ADR-010: One shop per seller (`Shop.ownerId` unique)

**Status:** Accepted  
**Why:** Simplifies MVP seller dashboard and JWT `shopId` claim.  
**Future:** Multi-shop would need active-shop selector + schema change.

---

## ADR-011: Auto-install `fruit-shop` on shop creation

**Status:** Accepted  
**Location:** `shops.service.ts` create handler.  
**Why:** Demo-ready experience; first vertical is the reference implementation.

---

## ADR-012: Prisma + PostgreSQL

**Status:** Accepted  
**Why:** Typed queries, migrations, good NestJS integration.  
**Note:** Money fields use `Decimal`; mapped to `number` in API responses.

---

## ADR-013: BullMQ placeholder for async work

**Status:** Accepted (skeleton)  
**Why:** Order fulfillment, ERP sync, and emails should not block HTTP.  
**Current:** `OrderQueueProcessor` logs jobs — implement real handlers per ROADMAP.

---

## ADR-014: No Next.js API routes for domain

**Status:** Accepted  
**Why:** Would duplicate NestJS and blur SSOT for business rules.

---

## ADR-015: Middleware cookie check + client ProtectedRoute

**Status:** Accepted  
**Why:** Middleware blocks unauthenticated document requests; client guard handles hydrated Zustand session.

---

## Revisit later

| Topic | Trigger to reconsider |
|-------|----------------------|
| Multi-shop per seller | Enterprise seller demand |
| GraphQL | Many varied clients + over-fetching pain |
| Plugin marketplace billing | Monetization phase |
| `@commerce/ui` extraction | 3+ apps sharing components |
