import type { ModuleRegistryEntry } from "@/types";
import { fruitShopPlugin } from "@/modules/fruit-shop";

/**
 * Lazy-load registry for code-splitting plugin bundles.
 * Add new modules here when creating juice-shop, cake-shop, etc.
 */
export const moduleRegistry: Record<string, ModuleRegistryEntry> = {
  "fruit-shop": {
    plugin: fruitShopPlugin,
    load: () => import("@/modules/fruit-shop"),
  },
};

export async function loadModule(moduleId: string) {
  const entry = moduleRegistry[moduleId];
  if (!entry) return null;
  const mod = await entry.load();
  return mod.default ?? entry.plugin;
}
