"use client";

import { useEffect, useState } from "react";
import { Spinner } from "@/shared/components/ui/spinner";

/**
 * Renders children only after mount — avoids SSR/client DOM mismatches.
 */
export function ClientOnly({
  children,
  fallback,
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      fallback ?? (
        <div className="flex min-h-[8rem] items-center justify-center">
          <Spinner />
        </div>
      )
    );
  }

  return <>{children}</>;
}
