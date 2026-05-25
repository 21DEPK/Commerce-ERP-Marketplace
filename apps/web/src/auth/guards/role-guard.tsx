"use client";

import type { Role } from "@/types";
import { useAuth } from "../hooks/use-auth";

export function RoleGuard({
  allowed,
  children,
  fallback = null,
}: {
  allowed: Role[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const { isRole } = useAuth();
  if (!isRole(...allowed)) return <>{fallback}</>;
  return <>{children}</>;
}
