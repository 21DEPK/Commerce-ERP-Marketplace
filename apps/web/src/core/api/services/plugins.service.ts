import { apiClient } from "@/core/api/client";
import { API_ENDPOINTS } from "@/core/api/endpoints";
import type { ApiResponse, PluginCatalogItem } from "@/types";

export const pluginsApiService = {
  getCatalog() {
    return apiClient
      .get<ApiResponse<PluginCatalogItem[]>>(API_ENDPOINTS.plugins.catalog)
      .then((r) => r.data.data);
  },
};
