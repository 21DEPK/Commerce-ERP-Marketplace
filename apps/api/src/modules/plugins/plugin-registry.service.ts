import { Injectable, OnModuleInit } from "@nestjs/common";
import type { PluginCatalogItem } from "@commerce/shared-types";
import { PrismaService } from "../../prisma/prisma.service";
import { fruitShopPluginDefinition } from "../../plugins/fruit-shop/fruit-shop.plugin";

/** Server-side plugin registry — add juice, cakes, ghee modules here */
const BUILTIN_PLUGINS: PluginCatalogItem[] = [fruitShopPluginDefinition];

@Injectable()
export class PluginRegistryService implements OnModuleInit {
  constructor(private prisma: PrismaService) {}

  async onModuleInit() {
    for (const plugin of BUILTIN_PLUGINS) {
      await this.prisma.plugin.upsert({
        where: { id: plugin.id },
        create: {
          id: plugin.id,
          slug: plugin.slug,
          name: plugin.name,
          description: plugin.description,
          version: plugin.version,
          category: plugin.category,
        },
        update: {
          name: plugin.name,
          description: plugin.description,
          version: plugin.version,
          category: plugin.category,
        },
      });
    }
  }

  getCatalog(): PluginCatalogItem[] {
    return BUILTIN_PLUGINS;
  }
}
