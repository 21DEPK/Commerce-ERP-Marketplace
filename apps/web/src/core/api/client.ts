import axios, {
  type AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from "axios";
import type { ApiErrorBody, AuthTokens } from "@commerce/shared-types";
import type { ApiResponse } from "@/types";
import { appConfig } from "@/core/config/app.config";
import { API_ENDPOINTS } from "./endpoints";

type TokenGetter = () => string | null;
type RefreshGetter = () => string | null;
type SessionUpdater = (tokens: AuthTokens) => void;
type LogoutHandler = () => void;

let getAccessToken: TokenGetter | null = null;
let getRefreshToken: RefreshGetter | null = null;
let onTokensRefreshed: SessionUpdater | null = null;
let onUnauthorized: LogoutHandler | null = null;

let refreshPromise: Promise<string | null> | null = null;

export function registerAuthHandlers(handlers: {
  getAccessToken: TokenGetter;
  getRefreshToken: RefreshGetter;
  onTokensRefreshed: SessionUpdater;
  onUnauthorized: LogoutHandler;
}): void {
  getAccessToken = handlers.getAccessToken;
  getRefreshToken = handlers.getRefreshToken;
  onTokensRefreshed = handlers.onTokensRefreshed;
  onUnauthorized = handlers.onUnauthorized;
}

async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = getRefreshToken?.();
  if (!refreshToken) return null;

  const { data } = await axios.post<ApiResponse<AuthTokens>>(
    `${appConfig.apiUrl}${API_ENDPOINTS.auth.refresh}`,
    { refreshToken },
  );

  onTokensRefreshed?.(data.data);
  return data.data.accessToken;
}

function createApiClient(): AxiosInstance {
  const client = axios.create({
    baseURL: appConfig.apiUrl,
    timeout: 30000,
    headers: { "Content-Type": "application/json" },
  });

  client.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const token = getAccessToken?.();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError<ApiErrorBody>) => {
      const original = error.config as InternalAxiosRequestConfig & {
        _retry?: boolean;
      };

      if (
        error.response?.status === 401 &&
        original &&
        !original._retry &&
        !original.url?.includes(API_ENDPOINTS.auth.refresh)
      ) {
        original._retry = true;

        try {
          if (!refreshPromise) {
            refreshPromise = refreshAccessToken().finally(() => {
              refreshPromise = null;
            });
          }
          const newToken = await refreshPromise;
          if (newToken) {
            original.headers.Authorization = `Bearer ${newToken}`;
            return client(original);
          }
        } catch {
          onUnauthorized?.();
        }
      }

      if (error.response?.status === 401) {
        onUnauthorized?.();
      }

      return Promise.reject(error);
    },
  );

  return client;
}

export const apiClient = createApiClient();

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    return error.response?.data?.message ?? error.message ?? "Request failed";
  }
  if (error instanceof Error) return error.message;
  return "An unexpected error occurred";
}
