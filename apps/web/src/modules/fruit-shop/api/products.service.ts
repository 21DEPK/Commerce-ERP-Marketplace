import { apiClient } from "@/core/api/client";
import { API_ENDPOINTS } from "@/core/api/endpoints";
import type {
  ApiResponse,
  CreateProductDto,
  ListParams,
  PaginatedResponse,
  Product,
  UpdateProductDto,
} from "@/types";
import { FRUIT_SHOP_ID } from "../index";

export const fruitProductsService = {
  list(shopId: string, params?: ListParams) {
    return apiClient
      .get<ApiResponse<PaginatedResponse<Product>>>(
        API_ENDPOINTS.products.list(shopId, FRUIT_SHOP_ID),
        { params },
      )
      .then((r) => r.data.data);
  },

  create(shopId: string, payload: CreateProductDto) {
    return apiClient
      .post<ApiResponse<Product>>(
        API_ENDPOINTS.products.create(shopId, FRUIT_SHOP_ID),
        payload,
      )
      .then((r) => r.data.data);
  },

  update(shopId: string, id: string, payload: UpdateProductDto) {
    return apiClient
      .patch<ApiResponse<Product>>(
        API_ENDPOINTS.products.byId(shopId, FRUIT_SHOP_ID, id),
        payload,
      )
      .then((r) => r.data.data);
  },

  async remove(shopId: string, id: string): Promise<void> {
    await apiClient.delete(
      API_ENDPOINTS.products.byId(shopId, FRUIT_SHOP_ID, id),
    );
  },
};
