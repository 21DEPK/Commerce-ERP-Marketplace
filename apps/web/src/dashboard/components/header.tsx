"use client";

import { LogOut, Menu, User } from "lucide-react";
import { useAuth } from "@/auth/hooks/use-auth";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";

export function DashboardHeader({
  onMenuClick,
}: {
  onMenuClick?: () => void;
}) {
  const { user, logout, role } = useAuth();

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-card px-4 lg:px-6">
      <div className="flex items-center gap-3">
        {onMenuClick ? (
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenuClick}>
            <Menu className="h-5 w-5" />
          </Button>
        ) : null}
        <span className="text-sm text-muted-foreground lg:hidden">Dashboard</span>
      </div>

      <div className="flex items-center gap-3">
        {role ? <Badge variant="outline">{role}</Badge> : null}
        <div className="hidden items-center gap-2 sm:flex">
          <User className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">{user?.name}</span>
        </div>
        <Button variant="ghost" size="icon" onClick={() => logout()} aria-label="Logout">
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
