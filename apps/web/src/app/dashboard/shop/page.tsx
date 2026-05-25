"use client";

import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PageHeader } from "@/shared/components/layout/page-header";
import { Card } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { Button } from "@/shared/components/ui/button";
import { RoleGuard } from "@/auth/guards/role-guard";
import { ROLES } from "@/core/permissions/constants";
import { shopsService } from "@/core/api/services/shops.service";
import { useModuleStore } from "@/core/module-loader/module-store";
import { useAuth } from "@/auth/hooks/use-auth";

const shopSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
});

type ShopForm = z.infer<typeof shopSchema>;

export default function ShopPage() {
  const { user } = useAuth();
  const setActiveShop = useModuleStore((s) => s.setActiveShop);
  const activeShopId = useModuleStore((s) => s.activeShopId);

  const form = useForm<ShopForm>({
    resolver: zodResolver(shopSchema),
    defaultValues: { name: "" },
  });

  const createShop = useMutation({
    mutationFn: (data: ShopForm) => shopsService.create(data),
    onSuccess: (shop) => {
      setActiveShop(shop.id);
      useModuleStore.getState().setInstalledPlugins(shop.installedPlugins);
    },
  });

  return (
    <RoleGuard
      allowed={[ROLES.SELLER, ROLES.ADMIN]}
      fallback={
        <p className="text-muted-foreground">Only sellers can manage shops.</p>
      }
    >
      <PageHeader
        title="My Shop"
        description="Create and manage your marketplace storefront."
      />
      <Card>
        <p className="text-sm text-muted-foreground">
          Active shop: <strong>{activeShopId ?? user?.shopId ?? "None"}</strong>
        </p>
        <form
          className="mt-4 space-y-4"
          onSubmit={form.handleSubmit((data) => createShop.mutate(data))}
        >
          <div>
            <label className="mb-1.5 block text-sm font-medium">Shop name</label>
            <Input {...form.register("name")} />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium">Description</label>
            <Input {...form.register("description")} />
          </div>
          <Button type="submit" isLoading={createShop.isPending}>
            Create shop
          </Button>
        </form>
      </Card>
    </RoleGuard>
  );
}
