import type { MarketplacePlugin } from "@/types";
import { fruitShopPlugin } from "@/modules/fruit-shop";

/** Central catalog of installable marketplace plugins */
const PLUGIN_CATALOG: MarketplacePlugin[] = [fruitShopPlugin];

const pluginMap = new Map<string, MarketplacePlugin>(
  PLUGIN_CATALOG.map((p) => [p.id, p]),
);

export function getPluginCatalog(): MarketplacePlugin[] {
  return [...PLUGIN_CATALOG];
}

export function getPluginById(id: string): MarketplacePlugin | undefined {
  return pluginMap.get(id);
}

export function getPluginBySlug(slug: string): MarketplacePlugin | undefined {
  return PLUGIN_CATALOG.find((p) => p.slug === slug);
}

export function getInstalledPlugins(ids: string[]): MarketplacePlugin[] {
  return ids
    .map((id) => pluginMap.get(id))
    .filter((p): p is MarketplacePlugin => p !== undefined);
}
