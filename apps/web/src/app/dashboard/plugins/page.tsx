"use client";

import { useMutation } from "@tanstack/react-query";
import { Check, Download } from "lucide-react";
import { PageHeader } from "@/shared/components/layout/page-header";
import { Card } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";
import { getPluginCatalog } from "@/plugins/registry";
import { useModuleStore } from "@/core/module-loader/module-store";
import { RoleGuard } from "@/auth/guards/role-guard";
import { ROLES } from "@/core/permissions/constants";
import { shopsService } from "@/core/api/services/shops.service";

export default function PluginsPage() {
  const catalog = getPluginCatalog();
  const installedIds = useModuleStore((s) => s.installedPluginIds);
  const installPlugin = useModuleStore((s) => s.installPlugin);
  const uninstallPlugin = useModuleStore((s) => s.uninstallPlugin);
  const setInstalledPlugins = useModuleStore((s) => s.setInstalledPlugins);
  const shopId = useModuleStore((s) => s.activeShopId);

  const installMutation = useMutation({
    mutationFn: (pluginId: string) => {
      if (!shopId) throw new Error("Create a shop first");
      return shopsService.installPlugin(shopId, { pluginId });
    },
    onSuccess: (shop, pluginId) => {
      setInstalledPlugins(shop.installedPlugins);
      installPlugin(pluginId);
    },
  });

  const uninstallMutation = useMutation({
    mutationFn: (pluginId: string) => {
      if (!shopId) throw new Error("No active shop");
      return shopsService.uninstallPlugin(shopId, pluginId);
    },
    onSuccess: (shop, pluginId) => {
      setInstalledPlugins(shop.installedPlugins);
      uninstallPlugin(pluginId);
    },
  });

  return (
    <RoleGuard
      allowed={[ROLES.SELLER, ROLES.ADMIN]}
      fallback={<p className="text-muted-foreground">Seller access required.</p>}
    >
      <PageHeader
        title="Plugin marketplace"
        description="Install vertical modules for your shop — fruit, juice, cakes, ghee, and more."
      />

      {!shopId ? (
        <p className="text-sm text-amber-600">
          Create a shop first under My Shop before installing plugins.
        </p>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        {catalog.map((plugin) => {
          const Icon = plugin.icon;
          const installed = installedIds.includes(plugin.id);

          return (
            <Card key={plugin.id}>
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-primary/10 p-3 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{plugin.name}</h3>
                    {installed ? <Badge variant="success">Installed</Badge> : null}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{plugin.description}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    v{plugin.version} · {plugin.category}
                  </p>
                  <div className="mt-4">
                    {installed ? (
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={!shopId}
                        onClick={() => uninstallMutation.mutate(plugin.id)}
                        isLoading={uninstallMutation.isPending}
                      >
                        <Check className="h-4 w-4" />
                        Uninstall
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        disabled={!shopId}
                        onClick={() => installMutation.mutate(plugin.id)}
                        isLoading={installMutation.isPending}
                      >
                        <Download className="h-4 w-4" />
                        Install
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </RoleGuard>
  );
}
