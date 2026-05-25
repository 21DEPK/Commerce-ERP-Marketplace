import { Apple, LayoutDashboard, Package, ShoppingCart } from "lucide-react";
import { PERMISSIONS } from "@/core/permissions/constants";
import type { PluginMenuItem } from "@/types";

const BASE = "/dashboard/modules/fruit-shop";

export const fruitShopMenu: PluginMenuItem[] = [
  {
    id: "fruit-overview",
    label: "Overview",
    href: `${BASE}`,
    icon: LayoutDashboard,
    permission: PERMISSIONS.MODULE_ACCESS,
  },
  {
    id: "fruit-products",
    label: "Products",
    href: `${BASE}/products`,
    icon: Package,
    permission: PERMISSIONS.PRODUCT_READ,
  },
  {
    id: "fruit-orders",
    label: "Orders",
    href: `${BASE}/orders`,
    icon: ShoppingCart,
    permission: PERMISSIONS.ORDER_READ,
  },
  {
    id: "fruit-settings",
    label: "Module Settings",
    href: `${BASE}/settings`,
    icon: Apple,
    permission: PERMISSIONS.SHOP_MANAGE,
  },
];
