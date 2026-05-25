import { Apple } from "lucide-react";
import { PERMISSIONS } from "@/core/permissions/constants";
import type { MarketplacePlugin } from "@/types";
import { fruitShopMenu } from "./config/menu";
import { fruitShopRoutes } from "./config/routes";
import { fruitShopPages } from "./config/pages";

export const FRUIT_SHOP_ID = "fruit-shop";

export const fruitShopPlugin: MarketplacePlugin = {
  id: FRUIT_SHOP_ID,
  slug: "fruit-shop",
  name: "Fruit Shop",
  description: "Sell fresh fruits with inventory, pricing, and order workflows.",
  version: "1.0.0",
  icon: Apple,
  category: "food",
  requiredPermissions: [
    PERMISSIONS.PRODUCT_READ,
    PERMISSIONS.PRODUCT_WRITE,
    PERMISSIONS.ORDER_READ,
    PERMISSIONS.ORDER_MANAGE,
  ],
  menu: fruitShopMenu,
  routes: fruitShopRoutes,
  pages: fruitShopPages,
  enabledByDefault: true,
};

export default fruitShopPlugin;
