# Module / Plugin System

Vertical marketplace features (fruit, juice, cakes, …) are delivered as **plugins**.  
This doc explains the **dual registry** pattern and how to add a plugin end-to-end.

---

## Concepts

| Term | Meaning |
|------|---------|
| **Plugin** | Installable vertical (catalog metadata + optional config) |
| **moduleId** | Same as plugin `id` — scopes API data (`fruit-shop`) |
| **Installed plugin** | `ShopPlugin` row linking shop ↔ plugin |
| **FE module** | React bundle: routes, pages, menu, API services |

**Why dual registry:** The server authorizes installs and stores data; the client renders UX. Neither can replace the other.

---

## Architecture diagram

```mermaid
flowchart TB
  subgraph api [Backend]
    Reg[PluginRegistryService]
    DB[(Plugin + ShopPlugin)]
    Products[ProductsModule]
    Reg --> DB
    Products --> DB
  end
  subgraph web [Frontend]
    Cat[plugins/registry.ts]
    Loader[module-loader/registry.ts]
    Renderer[ModuleRenderer]
    Store[module-store Zustand]
    Cat --> Renderer
    Loader --> Renderer
    Store --> Sidebar[Dynamic sidebar]
  end
  InstallAPI[POST install plugin] --> DB
  InstallAPI --> Store
```

---

## Backend plugin lifecycle

### 1. Define catalog entry

`apps/api/src/plugins/<name>/<name>.plugin.ts`:

```typescript
export const fruitShopPluginDefinition: PluginCatalogItem = {
  id: "fruit-shop",
  slug: "fruit-shop",
  name: "Fruit Shop",
  // ...
  requiredPermissions: ["product:read", "product:write", ...],
};
```

### 2. Register in bootstrap registry

`apps/api/src/modules/plugins/plugin-registry.service.ts`:

```typescript
const BUILTIN_PLUGINS = [fruitShopPluginDefinition, /* juice */];
```

`onModuleInit()` upserts each into `Plugin` table.

### 3. Install on shop

- **Auto:** new shop create adds `fruit-shop` (`shops.service.ts`).
- **Manual:** `POST /shops/:id/plugins/install` body `{ pluginId, config? }`.
- **Uninstall:** `DELETE /shops/:id/plugins/:pluginId`.

### 4. Module-scoped APIs

Controllers use path: `/shops/:shopId/modules/:moduleId/...`  
Services verify `ShopPlugin` exists before mutations.

---

## Frontend plugin lifecycle

### 1. Module folder

`apps/web/src/modules/fruit-shop/`

```
fruit-shop/
├── index.ts           # exports fruitShopPlugin (MarketplacePlugin)
├── config/
│   ├── menu.ts        # sidebar links
│   ├── routes.ts      # path → React page component
│   ├── forms.ts       # FormFieldConfig[]
│   └── pages.ts       # Zod schemas + page metadata
├── pages/             # overview, products, orders, settings
└── api/               # products.service.ts, orders.service.ts
```

### 2. UI registry

`apps/web/src/plugins/registry.ts` — add to `PLUGIN_CATALOG`.

### 3. Code-split registry

`apps/web/src/core/module-loader/registry.ts`:

```typescript
"fruit-shop": {
  plugin: fruitShopPlugin,
  load: () => import("@/modules/fruit-shop"),
},
```

### 4. Client installed state

`useModuleStore` — `installedPluginIds: string[]`  
Updated after API install/uninstall; should sync from `Shop.installedPlugins` on login (roadmap).

### 5. Dynamic routing

| URL | Resolver |
|-----|----------|
| `/dashboard/modules/fruit-shop` | `ModuleRenderer` path `""` |
| `/dashboard/modules/fruit-shop/products` | path `products` |

File: `app/dashboard/modules/[moduleSlug]/[[...path]]/page.tsx`

### 6. Dynamic sidebar

`useNavigation()` merges `coreNavigation` + menus from `getInstalledPlugins(ids)`.

---

## Fruit shop reference (current)

| Menu item | Route path | Page | API |
|-----------|------------|------|-----|
| Overview | `""` | `overview-page.tsx` | stats queries |
| Products | `products` | `products-page.tsx` | CRUD via `fruitProductsService` |
| Orders | `orders` | `orders-page.tsx` | list + status update |
| Settings | `settings` | `settings-page.tsx` | placeholder |

Permissions on menu items gate visibility via `can(permission)`.

---

## Config-driven forms (within a module)

1. Define `FormFieldConfig[]` in `config/forms.ts`.
2. Define Zod schema in `config/pages.ts`.
3. Render `<ConfigForm config={...} />` in modal or page.

**Validation:** Zod on FE for UX; `CreateProductDto` on API is authoritative.

---

## Adding “juice-shop” (checklist)

### Backend

- [ ] `apps/api/src/plugins/juice-shop/juice-shop.plugin.ts`
- [ ] Add to `BUILTIN_PLUGINS` in `plugin-registry.service.ts`
- [ ] Run API — verify `Plugin` row in DB
- [ ] (Optional) juice-specific metadata in `Product.metadata` JSON

### Frontend

- [ ] Copy `modules/fruit-shop` → `modules/juice-shop`, rename ids
- [ ] `plugins/registry.ts` + `module-loader/registry.ts`
- [ ] Update API services to use `JUICE_SHOP_ID` constant
- [ ] Test install from `/dashboard/plugins`

### Docs

- [ ] `ROADMAP.md` — mark juice-shop in progress/done
- [ ] `API_CONTRACTS.md` if new endpoints
- [ ] This file — add juice to reference table

---

## Permissions per plugin

`PluginCatalogItem.requiredPermissions` documents intent.  
FE menus attach `permission` per item; API uses `@Roles()` on controllers.

Align new permissions in:

- `packages/shared-types` (`Permission` union)
- `apps/web/src/core/permissions/constants.ts` (`PERMISSIONS` + `satisfies`)
- `rbac.ts` role maps

---

## Anti-patterns

| Don't | Do instead |
|-------|------------|
| Put Prisma in `apps/web` | Call NestJS API |
| Single registry for UI + API | Keep dual registry in sync |
| Hardcode `fruit-shop` in shared components | Use `moduleId` param |
| Skip `ShopPlugin` check on API | `assertModuleInstalled()` in services |
