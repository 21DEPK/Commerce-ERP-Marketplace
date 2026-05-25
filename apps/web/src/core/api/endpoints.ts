/** REST paths aligned with NestJS apps/api */
export const API_ENDPOINTS = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    refresh: "/auth/refresh",
    me: "/auth/me",
    logout: "/auth/logout",
  },
  shops: {
    list: "/shops",
    create: "/shops",
    byId: (id: string) => `/shops/${id}`,
    plugins: (shopId: string) => `/shops/${shopId}/plugins`,
    installPlugin: (shopId: string) => `/shops/${shopId}/plugins/install`,
    uninstallPlugin: (shopId: string, pluginId: string) =>
      `/shops/${shopId}/plugins/${pluginId}`,
  },
  products: {
    list: (shopId: string, moduleId: string) =>
      `/shops/${shopId}/modules/${moduleId}/products`,
    create: (shopId: string, moduleId: string) =>
      `/shops/${shopId}/modules/${moduleId}/products`,
    byId: (shopId: string, moduleId: string, id: string) =>
      `/shops/${shopId}/modules/${moduleId}/products/${id}`,
  },
  orders: {
    list: (shopId: string, moduleId: string) =>
      `/shops/${shopId}/modules/${moduleId}/orders`,
    byId: (shopId: string, moduleId: string, id: string) =>
      `/shops/${shopId}/modules/${moduleId}/orders/${id}`,
    updateStatus: (shopId: string, moduleId: string, id: string) =>
      `/shops/${shopId}/modules/${moduleId}/orders/${id}/status`,
  },
  inventory: {
    adjust: (shopId: string, moduleId: string) =>
      `/shops/${shopId}/modules/${moduleId}/inventory/adjust`,
  },
  plugins: {
    catalog: "/plugins/catalog",
  },
  uploads: {
    file: "/uploads",
  },
  audit: {
    list: "/audit",
  },
} as const;
