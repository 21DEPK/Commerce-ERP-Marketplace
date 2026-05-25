"use client";

import { Card, CardHeader } from "@/shared/components/ui/card";
import { PageHeader } from "@/shared/components/layout/page-header";
import { fruitShopPlugin } from "../index";

export function FruitSettingsPage() {
  return (
    <div>
      <PageHeader
        title="Module Settings"
        description={`Configure ${fruitShopPlugin.name} v${fruitShopPlugin.version}`}
      />
      <Card>
        <CardHeader
          title="Fruit Shop configuration"
          description="Module-specific settings (units, tax, delivery zones) plug in here via config-driven forms."
        />
        <p className="text-sm text-muted-foreground">
          Extend this page with additional Zod schemas and FormField configs as your backend exposes module settings endpoints.
        </p>
      </Card>
    </div>
  );
}
