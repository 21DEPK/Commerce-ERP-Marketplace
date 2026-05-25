# API Contracts

REST API reference for `apps/api`.  
**Base URL:** `http://localhost:4000/api/v1` (configurable via `PORT`).

Types defined in `packages/shared-types/global.types.d.ts`.  
FE path builders: `apps/web/src/core/api/endpoints.ts`.

---

## Conventions

### Headers

| Header | When |
|--------|------|
| `Authorization: Bearer <accessToken>` | Protected routes |
| `Content-Type: application/json` | JSON bodies |
| `multipart/form-data` | `POST /uploads` field `file` |

### Success envelope

All successful responses pass through `TransformInterceptor`:

```json
{
  "success": true,
  "data": { }
}
```

### Error envelope

`HttpExceptionFilter` format:

```json
{
  "success": false,
  "data": null,
  "message": "Human readable message",
  "code": "401"
}
```

Validation errors may include field details in `message` (comma-separated) from class-validator.

### Pagination query params

Used on list endpoints:

| Param | Type | Default |
|-------|------|---------|
| `page` | number | 1 |
| `limit` | number | 10 (max 100 on products) |
| `search` | string | optional (products) |

Response wrapper: `PaginatedResponse<T>`:

```json
{
  "data": [],
  "meta": { "total": 0, "page": 1, "limit": 10, "totalPages": 1 }
}
```

---

## Auth

| Method | Path | Auth | Body | Response `data` |
|--------|------|------|------|-----------------|
| POST | `/auth/register` | — | `RegisterPayload` | `AuthTokens` |
| POST | `/auth/login` | — | `LoginCredentials` | `AuthTokens` |
| POST | `/auth/refresh` | — | `{ refreshToken: string }` | `AuthTokens` |
| GET | `/auth/me` | JWT | — | `User` |
| POST | `/auth/logout` | JWT | — | void |

### AuthTokens

```typescript
{
  accessToken: string;   // JWT
  refreshToken: string;  // opaque, DB-stored
  expiresIn: number;     // access TTL seconds
}
```

### JWT payload (access)

```typescript
{ sub, email, name, role, shopId? }
```

**Refresh behavior:** Old refresh row deleted on successful refresh (rotation).

---

## Shops

| Method | Path | Roles | Body | Response `data` |
|--------|------|-------|------|-----------------|
| POST | `/shops` | seller, admin | `CreateShopDto` | `Shop` |
| GET | `/shops/:id` | JWT (owner or admin) | — | `Shop` |
| POST | `/shops/:id/plugins/install` | seller, admin | `InstallPluginDto` | `Shop` |
| DELETE | `/shops/:id/plugins/:pluginId` | seller, admin | — | `Shop` |

### Shop object

```typescript
{
  id, name, slug, ownerId, description?,
  installedPlugins: string[],  // plugin ids
  createdAt, updatedAt?
}
```

**Business rules:**

- One shop per seller (`ownerId` unique).
- Create auto-installs `fruit-shop` plugin.
- Slug generated from name + timestamp suffix.

---

## Products (module-scoped)

Base: `/shops/:shopId/modules/:moduleId/products`

| Method | Path | Roles | Body | Response |
|--------|------|-------|------|----------|
| GET | `/` | JWT | query: page, limit, search | `PaginatedResponse<Product>` |
| POST | `/` | seller, admin | `CreateProductDto` | `Product` |
| PATCH | `/:id` | seller, admin | `UpdateProductDto` | `Product` |
| DELETE | `/:id` | seller, admin | — | void |

**Rules:**

- `moduleId` must be installed on shop (`ShopPlugin` exists).
- SKU unique per `(shopId, moduleId)`.
- Seller must own shop (except admin overrides where implemented).

---

## Orders (module-scoped)

Base: `/shops/:shopId/modules/:moduleId/orders`

| Method | Path | Roles | Body | Response |
|--------|------|-------|------|----------|
| GET | `/` | JWT | query: page, limit | `PaginatedResponse<Order>` |
| PATCH | `/:id/status` | seller, admin | `UpdateOrderStatusDto` | `Order` |

### OrderStatus enum

`pending` → `confirmed` → `processing` → `shipped` → `delivered` | `cancelled`

**Not yet implemented:** `POST` create order (customer checkout) — see ROADMAP.

---

## Inventory

Base: `/shops/:shopId/modules/:moduleId/inventory`

| Method | Path | Roles | Body | Response |
|--------|------|-------|------|----------|
| POST | `/adjust` | seller, admin | `InventoryAdjustmentDto` | `{ productId, stock }` |

Creates `InventoryLog` row and updates product `stock` via increment.

---

## Plugins catalog

| Method | Path | Auth | Response `data` |
|--------|------|------|-----------------|
| GET | `/plugins/catalog` | — | `PluginCatalogItem[]` |

Public catalog from in-code registry (synced to DB on API boot).

---

## Uploads

| Method | Path | Auth | Body | Response |
|--------|------|------|------|----------|
| POST | `/uploads` | JWT | multipart `file` | `UploadedFile` |

Files stored under `UPLOAD_DIR` (default `./uploads`).

---

## Audit

| Method | Path | Roles | Response |
|--------|------|-------|----------|
| GET | `/audit` | admin | `AuditLog[]` (last 50) |

---

## FE ↔ API gaps (intentional / pending)

These exist in `apps/web/src/core/api/endpoints.ts` but **no API handler yet**:

| FE constant | Status |
|-------------|--------|
| `shops.list` | Not implemented |
| `orders.create` | Not implemented |
| `orders.byId` | Not implemented |

Do not call from FE until documented here as live.

---

## Swagger

Interactive docs: `GET http://localhost:4000/api/docs`

When adding endpoints: update controller, DTO, `global.types.d.ts`, this file, and `apps/web/.../endpoints.ts` if consumed by web.
