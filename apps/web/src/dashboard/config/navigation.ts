import { LayoutDashboard, Store, Puzzle, Settings } from "lucide-react";
import { PERMISSIONS } from "@/core/permissions/constants";
import type { NavItem } from "@/types";

export type { NavItem };

export const coreNavigation: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    id: "shop",
    label: "My Shop",
    href: "/dashboard/shop",
    icon: Store,
    permission: PERMISSIONS.SHOP_MANAGE,
  },
  {
    id: "plugins",
    label: "Plugins",
    href: "/dashboard/plugins",
    icon: Puzzle,
    permission: PERMISSIONS.PLUGIN_INSTALL,
  },
  {
    id: "settings",
    label: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];
