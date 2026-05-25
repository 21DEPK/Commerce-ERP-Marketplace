"use client";

import { formatDate } from "@/shared/lib/utils";

/**
 * Locale-sensitive date formatting — client-only to match hydration-safe output.
 */
export function FormattedDate({ value }: { value: string | Date }) {
  return <span suppressHydrationWarning>{formatDate(value)}</span>;
}
