import { apiClient } from "@/core/api/client";
import { API_ENDPOINTS } from "@/core/api/endpoints";
import type {
  ApiResponse,
  CreateShopDto,
  InstallPluginDto,
  Shop,
} from "@/types";

export const shopsService = {
  getById(id: string) {
    return apiClient
      .get<ApiResponse<Shop>>(API_ENDPOINTS.shops.byId(id))
      .then((r) => r.data.data);
  },

  create(payload: CreateShopDto) {
    return apiClient
      .post<ApiResponse<Shop>>(API_ENDPOINTS.shops.create, payload)
      .then((r) => r.data.data);
  },

  installPlugin(shopId: string, body: InstallPluginDto) {
    return apiClient
      .post<ApiResponse<Shop>>(API_ENDPOINTS.shops.installPlugin(shopId), body)
      .then((r) => r.data.data);
  },

  uninstallPlugin(shopId: string, pluginId: string) {
    return apiClient
      .delete<ApiResponse<Shop>>(
        API_ENDPOINTS.shops.uninstallPlugin(shopId, pluginId),
      )
      .then((r) => r.data.data);
  },
};
