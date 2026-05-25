import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from "@nestjs/common";
import { ShopsService } from "./shops.service";
import { CreateShopDto } from "./dto/create-shop.dto";
import { InstallPluginDto } from "./dto/install-plugin.dto";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import {
  CurrentUser,
  type RequestUser,
} from "../../common/decorators/current-user.decorator";

@Controller("shops")
@UseGuards(JwtAuthGuard, RolesGuard)
export class ShopsController {
  constructor(private shops: ShopsService) {}

  @Roles("seller", "admin")
  @Post()
  create(@CurrentUser() user: RequestUser, @Body() dto: CreateShopDto) {
    return this.shops.create(user.id, dto);
  }

  @Get(":id")
  findOne(@Param("id") id: string, @CurrentUser() user: RequestUser) {
    return this.shops.findOne(id, user.id, user.role);
  }

  @Roles("seller", "admin")
  @Post(":id/plugins/install")
  install(
    @Param("id") shopId: string,
    @CurrentUser() user: RequestUser,
    @Body() dto: InstallPluginDto,
  ) {
    return this.shops.installPlugin(shopId, user.id, dto);
  }

  @Roles("seller", "admin")
  @Delete(":id/plugins/:pluginId")
  uninstall(
    @Param("id") shopId: string,
    @Param("pluginId") pluginId: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.shops.uninstallPlugin(shopId, user.id, pluginId);
  }
}
