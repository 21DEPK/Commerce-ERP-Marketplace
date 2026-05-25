import type { PluginRoute } from "@/types";
import { FruitOverviewPage } from "../pages/overview-page";
import { FruitProductsPage } from "../pages/products-page";
import { FruitOrdersPage } from "../pages/orders-page";
import { FruitSettingsPage } from "../pages/settings-page";
import { PERMISSIONS } from "@/core/permissions/constants";

export const fruitShopRoutes: PluginRoute[] = [
  {
    path: "",
    label: "Overview",
    component: FruitOverviewPage,
    permission: PERMISSIONS.MODULE_ACCESS,
  },
  {
    path: "products",
    label: "Products",
    component: FruitProductsPage,
    permission: PERMISSIONS.PRODUCT_READ,
  },
  {
    path: "orders",
    label: "Orders",
    component: FruitOrdersPage,
    permission: PERMISSIONS.ORDER_READ,
  },
  {
    path: "settings",
    label: "Settings",
    component: FruitSettingsPage,
    permission: PERMISSIONS.SHOP_MANAGE,
  },
];
