import { Body, Controller, Param, Post, UseGuards } from "@nestjs/common";
import { InventoryService } from "./inventory.service";
import { AdjustInventoryDto } from "./dto/adjust-inventory.dto";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";

@Controller("shops/:shopId/modules/:moduleId/inventory")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("seller", "admin")
export class InventoryController {
  constructor(private inventory: InventoryService) {}

  @Post("adjust")
  adjust(
    @Param("shopId") shopId: string,
    @Param("moduleId") moduleId: string,
    @Body() dto: AdjustInventoryDto,
  ) {
    return this.inventory.adjust(shopId, moduleId, dto);
  }
}
