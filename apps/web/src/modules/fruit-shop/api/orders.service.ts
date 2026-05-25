import { apiClient } from "@/core/api/client";
import { API_ENDPOINTS } from "@/core/api/endpoints";
import type {
  ApiResponse,
  ListParams,
  Order,
  OrderStatus,
  PaginatedResponse,
  UpdateOrderStatusDto,
} from "@/types";
import { FRUIT_SHOP_ID } from "../index";

export const fruitOrdersService = {
  list(shopId: string, params?: ListParams) {
    return apiClient
      .get<ApiResponse<PaginatedResponse<Order>>>(
        API_ENDPOINTS.orders.list(shopId, FRUIT_SHOP_ID),
        { params },
      )
      .then((r) => r.data.data);
  },

  updateStatus(shopId: string, id: string, status: OrderStatus) {
    const body: UpdateOrderStatusDto = { status };
    return apiClient
      .patch<ApiResponse<Order>>(
        API_ENDPOINTS.orders.updateStatus(shopId, FRUIT_SHOP_ID, id),
        body,
      )
      .then((r) => r.data.data);
  },
};
