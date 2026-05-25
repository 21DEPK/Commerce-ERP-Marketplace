# Database Schema

**ORM:** Prisma  
**File:** `apps/api/prisma/schema.prisma`  
**Database:** PostgreSQL

---

## ER overview

```mermaid
erDiagram
  User ||--o| Shop : owns
  User ||--o{ Order : places
  User ||--o{ RefreshToken : has
  User ||--o{ AuditLog : writes
  Shop ||--o{ ShopPlugin : installs
  Plugin ||--o{ ShopPlugin : listed_in
  Shop ||--o{ Product : has
  Shop ||--o{ Order : receives
  Order ||--o{ OrderItem : contains
```

---

## Enums

### Role (User.role)

| Value | Meaning |
|-------|---------|
| `customer` | Buyer |
| `seller` | Shop owner (max one shop) |
| `admin` | Platform admin |

### OrderStatus

`pending` → `confirmed` → `processing` → `shipped` → `delivered` | `cancelled`

---

## Models

### User

| Field | Type | Notes |
|-------|------|-------|
| id | cuid | PK |
| email | string | unique |
| passwordHash | string | bcrypt |
| name | string | |
| role | Role | default `customer` |
| shop | Shop? | 1:1 optional (sellers) |

### RefreshToken

Opaque refresh tokens for session rotation.

| Field | Notes |
|-------|-------|
| token | unique, 48-byte hex |
| expiresAt | TTL from env (`JWT_REFRESH_EXPIRES`) |
| userId | FK → User, cascade delete |

### Shop

| Field | Notes |
|-------|-------|
| slug | unique URL identifier |
| ownerId | **unique** — one shop per user |
| plugins | ShopPlugin[] |

### Plugin

Catalog row (seeded from code registry).

| Field | Notes |
|-------|-------|
| id | stable id e.g. `fruit-shop` |
| slug | unique |
| isActive | soft disable flag |

### ShopPlugin

| Field | Notes |
|-------|-------|
| @@id | [shopId, pluginId] |
| config | JSON — plugin-specific settings |
| installedAt | timestamp |

### Product

Scoped by shop + vertical module.

| Field | Notes |
|-------|-------|
| moduleId | plugin id (`fruit-shop`) |
| price | Decimal(12,2) → number in API |
| stock | int, adjusted via inventory |
| @@unique | [shopId, moduleId, sku] |
| metadata | JSON extensibility |

### Order

| Field | Notes |
|-------|-------|
| moduleId | plugin id |
| customerId | FK User |
| customerName | denormalized snapshot |
| subtotal, tax, total | Decimal |
| items | OrderItem[] |

### OrderItem

Line snapshot (no FK to Product — preserves history if product deleted).

| Field | Notes |
|-------|-------|
| productId | reference only |
| productName | snapshot |
| unitPrice, total | Decimal |

### InventoryLog

Append-only audit of stock changes.

| Field | Notes |
|-------|-------|
| quantityDelta | signed int |
| reason | optional text |

### AuditLog

| Field | Notes |
|-------|-------|
| action | e.g. `product.create`, `plugin.install` |
| entity, entityId | target reference |
| metadata | JSON context |

### UploadedFile

| Field | Notes |
|-------|-------|
| path | server filesystem path |
| url | public URL path |

---

## Business rules (DB-level intent)

1. **Seller ↔ Shop:** at most one shop per `ownerId`.
2. **Plugin install:** must exist in `Plugin` before `ShopPlugin` insert.
3. **Product SKU:** unique within shop + module.
4. **Order items:** snapshots; price at time of order.
5. **Cascade:** deleting shop removes products, orders, shop plugins.

---

## Seed data

**Script:** `apps/api/prisma/seed.ts`

| Entity | Values |
|--------|--------|
| Users | seller@demo.com, admin@demo.com, customer@demo.com (password `demo123`) |
| Plugin | fruit-shop |
| Shop | Fresh Harvest (seller-owned) |
| Product | Alphonso Mango sample |

Run: `npm run db:seed -w @commerce/api`

---

## Commands

```bash
npm run db:generate   # Prisma client
npm run db:push -w @commerce/api   # dev schema sync
npm run db:migrate -w @commerce/api   # production migrations (when added)
npm run db:seed -w @commerce/api
```

---

## Type mapping to API

Prisma models map to `@commerce/shared-types` via `apps/api/src/common/utils/map-entities.ts`:

- `Decimal` → `number`
- `DateTime` → ISO `string`

When adding columns: update schema, mapper, `global.types.d.ts`, `API_CONTRACTS.md`.
