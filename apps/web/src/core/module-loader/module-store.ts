import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ModuleStoreState {
  installedPluginIds: string[];
  activeShopId: string | null;
  setInstalledPlugins: (ids: string[]) => void;
  installPlugin: (pluginId: string) => void;
  uninstallPlugin: (pluginId: string) => void;
  setActiveShop: (shopId: string | null) => void;
}

export const useModuleStore = create<ModuleStoreState>()(
  persist(
    (set, get) => ({
      installedPluginIds: ["fruit-shop"],
      activeShopId: "shop-1",

      setInstalledPlugins: (ids) => set({ installedPluginIds: ids }),

      installPlugin: (pluginId) => {
        const current = get().installedPluginIds;
        if (!current.includes(pluginId)) {
          set({ installedPluginIds: [...current, pluginId] });
        }
      },

      uninstallPlugin: (pluginId) => {
        set({
          installedPluginIds: get().installedPluginIds.filter((id) => id !== pluginId),
        });
      },

      setActiveShop: (shopId) => set({ activeShopId: shopId }),
    }),
    { name: "marketplace-modules" },
  ),
);
