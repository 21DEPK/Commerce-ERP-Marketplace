"use client";

import { useState } from "react";
import { ProtectedRoute } from "@/auth/guards/protected-route";
import { useStoreHydrated } from "@/shared/hooks/use-store-hydrated";
import { Spinner } from "@/shared/components/ui/spinner";
import { Sidebar } from "./sidebar";
import { DashboardHeader } from "./header";
import { MobileNav } from "./mobile-nav";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const storeHydrated = useStoreHydrated();

  return (
    <ProtectedRoute>
      <div className="flex h-screen overflow-hidden bg-background">
        {storeHydrated ? (
          <>
            <Sidebar />
            <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
          </>
        ) : (
          <div className="hidden w-64 shrink-0 border-r border-border bg-card lg:block" />
        )}
        <div className="flex min-w-0 flex-1 flex-col">
          {storeHydrated ? (
            <DashboardHeader onMenuClick={() => setMobileOpen(true)} />
          ) : (
            <div className="flex h-16 items-center justify-center border-b border-border">
              <Spinner className="h-5 w-5" />
            </div>
          )}
          <main className="flex-1 overflow-y-auto p-4 lg:p-6">
            {storeHydrated ? children : (
              <div className="flex min-h-[40vh] items-center justify-center">
                <Spinner />
              </div>
            )}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
