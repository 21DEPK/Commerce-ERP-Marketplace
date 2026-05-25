import { create } from "zustand";
import { persist } from "zustand/middleware";
import { jwtDecode } from "jwt-decode";
import type {
  AuthSession,
  AuthTokens,
  JwtPayload,
  LoginCredentials,
  RegisterPayload,
  Role,
} from "@/types";
import { appConfig } from "@/core/config/app.config";
import * as authService from "../services/auth.service";

interface AuthState {
  session: AuthSession | null;
  isLoading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => void;
  setSessionFromTokens: (tokens: AuthTokens) => void;
  clearError: () => void;
}

function sessionFromToken(tokens: AuthTokens): AuthSession {
  const payload = jwtDecode<JwtPayload>(tokens.accessToken);
  return {
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
    user: {
      id: payload.sub,
      email: payload.email,
      name: payload.name,
      role: payload.role,
      shopId: payload.shopId,
    },
  };
}

function setAuthCookie(accessToken: string): void {
  if (typeof document !== "undefined") {
    document.cookie = `${appConfig.auth.tokenCookie}=${accessToken}; path=/; max-age=86400; SameSite=Lax`;
  }
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      session: null,
      isLoading: false,
      error: null,

      login: async (credentials) => {
        set({ isLoading: true, error: null });
        try {
          const tokens = await authService.login(credentials);
          const session = sessionFromToken(tokens);
          set({ session, isLoading: false });
          setAuthCookie(tokens.accessToken);
        } catch (e) {
          set({
            isLoading: false,
            error: e instanceof Error ? e.message : "Login failed",
          });
          throw e;
        }
      },

      register: async (payload) => {
        set({ isLoading: true, error: null });
        try {
          const tokens = await authService.register(payload);
          const session = sessionFromToken(tokens);
          set({ session, isLoading: false });
          setAuthCookie(tokens.accessToken);
        } catch (e) {
          set({
            isLoading: false,
            error: e instanceof Error ? e.message : "Registration failed",
          });
          throw e;
        }
      },

      logout: () => {
        set({ session: null, error: null });
        if (typeof document !== "undefined") {
          document.cookie = `${appConfig.auth.tokenCookie}=; path=/; max-age=0`;
        }
        void authService.logout();
      },

      setSessionFromTokens: (tokens) => {
        const session = sessionFromToken(tokens);
        set({ session });
        setAuthCookie(tokens.accessToken);
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: "marketplace-auth",
      partialize: (state) => ({ session: state.session }),
    },
  ),
);

export const selectIsAuthenticated = (state: AuthState): boolean =>
  state.session !== null;

export const selectUserRole = (state: AuthState): Role | null =>
  state.session?.user.role ?? null;

export const selectAccessToken = (state: AuthState): string | null =>
  state.session?.accessToken ?? null;

export const selectRefreshToken = (state: AuthState): string | null =>
  state.session?.refreshToken ?? null;
