"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "../hooks/use-auth";
import { Spinner } from "@/shared/components/ui/spinner";
import { useStoreHydrated } from "@/shared/hooks/use-store-hydrated";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const storeHydrated = useStoreHydrated();
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!storeHydrated) return;
    if (!isAuthenticated) {
      router.replace("/login");
    }
  }, [storeHydrated, isAuthenticated, router]);

  if (!storeHydrated || !isAuthenticated) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return <>{children}</>;
}
