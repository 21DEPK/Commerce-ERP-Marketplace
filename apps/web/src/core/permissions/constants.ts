import type { Permission, Role } from "@/types";

export const ROLES = {
  CUSTOMER: "customer",
  SELLER: "seller",
  ADMIN: "admin",
} as const satisfies Record<string, Role>;

export const PERMISSIONS = {
  SHOP_CREATE: "shop:create",
  SHOP_MANAGE: "shop:manage",
  PLUGIN_INSTALL: "plugin:install",
  PLUGIN_UNINSTALL: "plugin:uninstall",
  PRODUCT_READ: "product:read",
  PRODUCT_WRITE: "product:write",
  ORDER_READ: "order:read",
  ORDER_WRITE: "order:write",
  ORDER_MANAGE: "order:manage",
  USER_MANAGE: "user:manage",
  MODULE_ACCESS: "module:access",
} as const satisfies Record<string, Permission>;
