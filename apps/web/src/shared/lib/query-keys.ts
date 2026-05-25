export const queryKeys = {
  auth: {
    me: ["auth", "me"] as const,
  },
  shops: {
    all: ["shops"] as const,
    detail: (id: string) => ["shops", id] as const,
    plugins: (shopId: string) => ["shops", shopId, "plugins"] as const,
  },
  plugins: {
    catalog: ["plugins", "catalog"] as const,
  },
  products: {
    list: (shopId: string, moduleId: string, params?: object) =>
      ["products", shopId, moduleId, params] as const,
    detail: (shopId: string, moduleId: string, id: string) =>
      ["products", shopId, moduleId, id] as const,
  },
  orders: {
    list: (shopId: string, moduleId: string, params?: object) =>
      ["orders", shopId, moduleId, params] as const,
    detail: (shopId: string, moduleId: string, id: string) =>
      ["orders", shopId, moduleId, id] as const,
  },
} as const;
