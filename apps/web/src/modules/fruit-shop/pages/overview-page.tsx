"use client";

import { Apple, Package, ShoppingCart, TrendingUp } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { PageHeader } from "@/shared/components/layout/page-header";
import { useModuleStore } from "@/core/module-loader/module-store";
import { queryKeys } from "@/shared/lib/query-keys";
import { fruitProductsService } from "../api/products.service";
import { fruitOrdersService } from "../api/orders.service";
import { formatCurrency } from "@/shared/lib/utils";

export function FruitOverviewPage() {
  const shopId = useModuleStore((s) => s.activeShopId) ?? "shop-1";

  const { data: products } = useQuery({
    queryKey: queryKeys.products.list(shopId, "fruit-shop"),
    queryFn: () => fruitProductsService.list(shopId),
  });

  const { data: orders } = useQuery({
    queryKey: queryKeys.orders.list(shopId, "fruit-shop"),
    queryFn: () => fruitOrdersService.list(shopId),
  });

  const totalRevenue =
    orders?.data.reduce((sum, o) => sum + o.total, 0) ?? 0;

  const stats = [
    {
      label: "Active Products",
      value: products?.meta.total ?? 0,
      icon: Package,
    },
    {
      label: "Orders",
      value: orders?.meta.total ?? 0,
      icon: ShoppingCart,
    },
    {
      label: "Revenue",
      value: formatCurrency(totalRevenue),
      icon: TrendingUp,
    },
    {
      label: "Module",
      value: "Fruit Shop",
      icon: Apple,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Fruit Shop"
        description="Manage your fresh fruit catalog, inventory, and orders."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="mt-2 text-2xl font-bold">{stat.value}</p>
                </div>
                <div className="rounded-lg bg-primary/10 p-2 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>
      <Card className="mt-6">
        <CardHeader
          title="Quick start"
          description="Use Products to add inventory and Orders to fulfill customer requests."
        />
      </Card>
    </div>
  );
}
