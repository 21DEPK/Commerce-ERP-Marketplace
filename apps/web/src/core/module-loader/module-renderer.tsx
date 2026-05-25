"use client";

import { Suspense, useMemo } from "react";
import type { MarketplacePlugin } from "@/types";
import { getPluginBySlug } from "@/plugins/registry";
import { Spinner } from "@/shared/components/ui/spinner";

interface ModuleRendererProps {
  moduleSlug: string;
  pagePath: string;
}

export function ModuleRenderer({ moduleSlug, pagePath }: ModuleRendererProps) {
  const plugin = useMemo(() => getPluginBySlug(moduleSlug), [moduleSlug]);

  if (!plugin) {
    return (
      <div className="rounded-lg border border-dashed border-border p-12 text-center text-muted-foreground">
        Module &quot;{moduleSlug}&quot; not found in plugin registry.
      </div>
    );
  }

  const route = plugin.routes.find((r) => r.path === pagePath);
  if (!route) {
    return (
      <div className="rounded-lg border border-dashed border-border p-12 text-center text-muted-foreground">
        Page &quot;{pagePath}&quot; not registered in {plugin.name}.
      </div>
    );
  }

  const PageComponent = route.component;

  return (
    <Suspense fallback={<Spinner className="mx-auto my-12" />}>
      <PageComponent />
    </Suspense>
  );
}

export function usePluginForSlug(slug: string): MarketplacePlugin | undefined {
  return getPluginBySlug(slug);
}
