"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/auth/stores/auth.store";
import { useModuleStore } from "@/core/module-loader/module-store";

function arePersistStoresReady(): boolean {
  return (
    useAuthStore.persist.hasHydrated() && useModuleStore.persist.hasHydrated()
  );
}

/**
 * Returns true after Zustand persist stores have rehydrated on the client.
 * Use before rendering UI that depends on localStorage-backed state to avoid hydration mismatches.
 */
export function useStoreHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const markReady = () => {
      if (arePersistStoresReady()) setHydrated(true);
    };

    markReady();

    const unsubAuth = useAuthStore.persist.onFinishHydration(markReady);
    const unsubModule = useModuleStore.persist.onFinishHydration(markReady);

    return () => {
      unsubAuth();
      unsubModule();
    };
  }, []);

  return hydrated;
}
