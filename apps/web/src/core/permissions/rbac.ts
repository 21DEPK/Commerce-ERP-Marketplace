import { PERMISSIONS } from "./constants";
import type { Permission, Role } from "@/types";

const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  customer: [PERMISSIONS.PRODUCT_READ, PERMISSIONS.ORDER_READ, PERMISSIONS.ORDER_WRITE],
  seller: [
    PERMISSIONS.SHOP_CREATE,
    PERMISSIONS.SHOP_MANAGE,
    PERMISSIONS.PLUGIN_INSTALL,
    PERMISSIONS.PLUGIN_UNINSTALL,
    PERMISSIONS.PRODUCT_READ,
    PERMISSIONS.PRODUCT_WRITE,
    PERMISSIONS.ORDER_READ,
    PERMISSIONS.ORDER_MANAGE,
    PERMISSIONS.MODULE_ACCESS,
  ],
  admin: Object.values(PERMISSIONS),
};

export function getPermissionsForRole(role: Role): Permission[] {
  return ROLE_PERMISSIONS[role] ?? [];
}

export function hasPermission(role: Role, permission: Permission): boolean {
  return getPermissionsForRole(role).includes(permission);
}

export function hasAnyRole(userRoles: Role[], allowed: Role[]): boolean {
  return userRoles.some((r) => allowed.includes(r));
}

export function canAccessModule(role: Role): boolean {
  return hasPermission(role, PERMISSIONS.MODULE_ACCESS) || role === "admin";
}
