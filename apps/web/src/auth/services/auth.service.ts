import { apiClient } from "@/core/api/client";
import { API_ENDPOINTS } from "@/core/api/endpoints";
import type {
  ApiResponse,
  AuthTokens,
  LoginCredentials,
  RegisterPayload,
  User,
} from "@/types";

export async function login(credentials: LoginCredentials): Promise<AuthTokens> {
  const { data } = await apiClient.post<ApiResponse<AuthTokens>>(
    API_ENDPOINTS.auth.login,
    credentials,
  );
  return data.data;
}

export async function register(payload: RegisterPayload): Promise<AuthTokens> {
  const { data } = await apiClient.post<ApiResponse<AuthTokens>>(
    API_ENDPOINTS.auth.register,
    payload,
  );
  return data.data;
}

export async function refresh(refreshToken: string): Promise<AuthTokens> {
  const { data } = await apiClient.post<ApiResponse<AuthTokens>>(
    API_ENDPOINTS.auth.refresh,
    { refreshToken },
  );
  return data.data;
}

export async function fetchCurrentUser(): Promise<User> {
  const { data } = await apiClient.get<ApiResponse<User>>(API_ENDPOINTS.auth.me);
  return data.data;
}

export async function logout(): Promise<void> {
  try {
    await apiClient.post(API_ENDPOINTS.auth.logout);
  } catch {
    // ignore — client clears session regardless
  }
}
