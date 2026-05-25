export const appConfig = {
  name: process.env.NEXT_PUBLIC_APP_NAME ?? "Commerce Marketplace",
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1",
  auth: {
    tokenKey: "mp_access_token",
    refreshKey: "mp_refresh_token",
    tokenCookie: "mp_token",
  },
  pagination: {
    defaultLimit: 10,
    maxLimit: 100,
  },
} as const;
