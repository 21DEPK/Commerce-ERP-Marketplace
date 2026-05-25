"use client";

import { useEffect } from "react";
import { useAuthStore } from "../stores/auth.store";
import { useModuleStore } from "@/core/module-loader/module-store";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const session = useAuthStore((s) => s.session);

  useEffect(() => {
    if (session?.accessToken && typeof document !== "undefined") {
      document.cookie = `mp_token=${session.accessToken}; path=/; max-age=86400; SameSite=Lax`;
    }
    if (session?.user.shopId) {
      useModuleStore.getState().setActiveShop(session.user.shopId);
    }
  }, [session?.accessToken, session?.user.shopId]);

  return <>{children}</>;
}
