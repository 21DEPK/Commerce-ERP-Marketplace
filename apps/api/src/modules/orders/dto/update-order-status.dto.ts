import { IsEnum } from "class-validator";
import type { OrderStatus } from "@commerce/shared-types";

export class UpdateOrderStatusDto {
  @IsEnum([
    "pending",
    "confirmed",
    "processing",
    "shipped",
    "delivered",
    "cancelled",
  ])
  status!: OrderStatus;
}
