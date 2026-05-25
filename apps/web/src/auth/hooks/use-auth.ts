"use client";

import { useAuthStore, selectIsAuthenticated, selectUserRole } from "../stores/auth.store";
import { hasPermission } from "@/core/permissions/rbac";
import type { Permission, Role } from "@/types";

export function useAuth() {
  const session = useAuthStore((s) => s.session);
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const role = useAuthStore(selectUserRole);
  const login = useAuthStore((s) => s.login);
  const register = useAuthStore((s) => s.register);
  const logout = useAuthStore((s) => s.logout);
  const isLoading = useAuthStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);

  const can = (permission: Permission): boolean => {
    if (!role) return false;
    return hasPermission(role, permission);
  };

  const isRole = (...roles: Role[]): boolean => {
    if (!role) return false;
    return roles.includes(role);
  };

  return {
    user: session?.user ?? null,
    isAuthenticated,
    role,
    login,
    register,
    logout,
    isLoading,
    error,
    can,
    isRole,
  };
}
