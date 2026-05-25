"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useState, useEffect } from "react";
import { registerAuthHandlers } from "@/core/api/client";
import {
  useAuthStore,
  selectAccessToken,
  selectRefreshToken,
} from "@/auth/stores/auth.store";
import { AuthProvider } from "@/auth/providers/auth-provider";
import { ClientOnly } from "@/shared/components/client-only";

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  const logout = useAuthStore((s) => s.logout);
  const setSessionFromTokens = useAuthStore((s) => s.setSessionFromTokens);

  useEffect(() => {
    registerAuthHandlers({
      getAccessToken: () => selectAccessToken(useAuthStore.getState()),
      getRefreshToken: () => selectRefreshToken(useAuthStore.getState()),
      onTokensRefreshed: (tokens) => setSessionFromTokens(tokens),
      onUnauthorized: () => logout(),
    });
  }, [logout, setSessionFromTokens]);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>{children}</AuthProvider>
      <ClientOnly>
        <ReactQueryDevtools initialIsOpen={false} />
      </ClientOnly>
    </QueryClientProvider>
  );
}
