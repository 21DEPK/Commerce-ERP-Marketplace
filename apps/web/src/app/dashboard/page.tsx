"use client";

import Link from "next/link";
import { useAuth } from "@/auth/hooks/use-auth";
import { useModuleStore } from "@/core/module-loader/module-store";
import { getInstalledPlugins } from "@/plugins/registry";
import { PageHeader } from "@/shared/components/layout/page-header";
import { Card } from "@/shared/components/ui/card";
import { RoleGuard } from "@/auth/guards/role-guard";
import { ROLES } from "@/core/permissions/constants";

export default function DashboardPage() {
  const { user } = useAuth();
  const installedIds = useModuleStore((s) => s.installedPluginIds);
  const plugins = getInstalledPlugins(installedIds);

  return (
    <div>
      <PageHeader
        title={`Welcome, ${user?.name ?? "User"}`}
        description="Your modular commerce control center."
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h3 className="font-semibold">Installed modules</h3>
          <ul className="mt-3 space-y-2">
            {plugins.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/dashboard/modules/${p.slug}` as "/dashboard"}
                  className="text-sm text-primary hover:underline"
                >
                  {p.name} v{p.version}
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        <RoleGuard allowed={[ROLES.SELLER, ROLES.ADMIN]}>
          <Card>
            <h3 className="font-semibold">Seller actions</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/dashboard/shop" className="text-primary hover:underline">
                  Manage shop
                </Link>
              </li>
              <li>
                <Link href="/dashboard/plugins" className="text-primary hover:underline">
                  Install plugins
                </Link>
              </li>
            </ul>
          </Card>
        </RoleGuard>
      </div>
    </div>
  );
}
