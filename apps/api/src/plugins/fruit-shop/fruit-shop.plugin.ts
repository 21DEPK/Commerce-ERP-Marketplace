import type { PluginCatalogItem } from "@commerce/shared-types";

export const fruitShopPluginDefinition: PluginCatalogItem = {
  id: "fruit-shop",
  slug: "fruit-shop",
  name: "Fruit Shop",
  description: "Sell fresh fruits with inventory, pricing, and order workflows.",
  version: "1.0.0",
  category: "food",
  requiredPermissions: [
    "product:read",
    "product:write",
    "order:read",
    "order:manage",
    "module:access",
  ],
  enabledByDefault: true,
};
