import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Query,
  UseGuards,
} from "@nestjs/common";
import { OrdersService } from "./orders.service";
import { UpdateOrderStatusDto } from "./dto/update-order-status.dto";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import {
  CurrentUser,
  type RequestUser,
} from "../../common/decorators/current-user.decorator";

@Controller("shops/:shopId/modules/:moduleId/orders")
@UseGuards(JwtAuthGuard, RolesGuard)
export class OrdersController {
  constructor(private orders: OrdersService) {}

  @Get()
  list(
    @Param("shopId") shopId: string,
    @Param("moduleId") moduleId: string,
    @Query("page") page?: number,
    @Query("limit") limit?: number,
  ) {
    return this.orders.list(shopId, moduleId, {
      page: Number(page),
      limit: Number(limit),
    });
  }

  @Roles("seller", "admin")
  @Patch(":id/status")
  updateStatus(
    @Param("shopId") shopId: string,
    @Param("moduleId") moduleId: string,
    @Param("id") id: string,
    @CurrentUser() user: RequestUser,
    @Body() dto: UpdateOrderStatusDto,
  ) {
    return this.orders.updateStatus(shopId, moduleId, id, user.id, dto);
  }
}
