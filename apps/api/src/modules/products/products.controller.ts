import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from "@nestjs/common";
import { ProductsService } from "./products.service";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";
import {
  CurrentUser,
  type RequestUser,
} from "../../common/decorators/current-user.decorator";

@Controller("shops/:shopId/modules/:moduleId/products")
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProductsController {
  constructor(private products: ProductsService) {}

  @Get()
  list(
    @Param("shopId") shopId: string,
    @Param("moduleId") moduleId: string,
    @Query("page") page?: number,
    @Query("limit") limit?: number,
    @Query("search") search?: string,
  ) {
    return this.products.list(shopId, moduleId, { page: Number(page), limit: Number(limit), search });
  }

  @Roles("seller", "admin")
  @Post()
  create(
    @Param("shopId") shopId: string,
    @Param("moduleId") moduleId: string,
    @CurrentUser() user: RequestUser,
    @Body() dto: CreateProductDto,
  ) {
    return this.products.create(shopId, moduleId, user.id, dto);
  }

  @Roles("seller", "admin")
  @Patch(":id")
  update(
    @Param("shopId") shopId: string,
    @Param("moduleId") moduleId: string,
    @Param("id") id: string,
    @CurrentUser() user: RequestUser,
    @Body() dto: UpdateProductDto,
  ) {
    return this.products.update(shopId, moduleId, id, user.id, dto);
  }

  @Roles("seller", "admin")
  @Delete(":id")
  remove(
    @Param("shopId") shopId: string,
    @Param("moduleId") moduleId: string,
    @Param("id") id: string,
    @CurrentUser() user: RequestUser,
  ) {
    return this.products.remove(shopId, moduleId, id, user.id);
  }
}
