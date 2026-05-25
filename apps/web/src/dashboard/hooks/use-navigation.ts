"use client";

import { useMemo } from "react";
import { useAuth } from "@/auth/hooks/use-auth";
import { useModuleStore } from "@/core/module-loader/module-store";
import { getInstalledPlugins } from "@/plugins/registry";
import { coreNavigation } from "../config/navigation";
import type { SidebarSection } from "@/types";

export type { SidebarSection };

export function useNavigation() {
  const { role, can } = useAuth();
  const installedIds = useModuleStore((s) => s.installedPluginIds);
  const fallbackIcon = coreNavigation[0]!.icon;

  return useMemo(() => {
    const core = coreNavigation.filter(
      (item) => !item.permission || (role && can(item.permission)),
    );

    const pluginSections: SidebarSection[] = getInstalledPlugins(installedIds).map(
      (plugin) => ({
        title: plugin.name,
        items: plugin.menu
          .filter((m) => !m.permission || (role && can(m.permission)))
          .map((m) => ({
            id: m.id,
            label: m.label,
            href: m.href,
            icon: m.icon ?? fallbackIcon,
            permission: m.permission,
          })),
      }),
    );

    return { core, pluginSections };
  }, [role, can, installedIds, fallbackIcon]);
}
