import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import type { PaginatedResponse, Product } from "@commerce/shared-types";
import { Prisma } from "@prisma/client";

const toJson = (v?: Record<string, unknown>): Prisma.InputJsonValue =>
  (v ?? {}) as Prisma.InputJsonValue;
import { PrismaService } from "../../prisma/prisma.service";
import { mapProduct } from "../../common/utils/map-entities";
import { AuditService } from "../audit/audit.service";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";

@Injectable()
export class ProductsService {
  constructor(
    private prisma: PrismaService,
    private audit: AuditService,
  ) {}

  async list(
    shopId: string,
    moduleId: string,
    query: { page?: number; limit?: number; search?: string },
  ): Promise<PaginatedResponse<Product>> {
    const page = query.page ?? 1;
    const limit = Math.min(query.limit ?? 10, 100);
    const where: Prisma.ProductWhereInput = {
      shopId,
      moduleId,
      ...(query.search
        ? {
            OR: [
              { name: { contains: query.search, mode: "insensitive" } },
              { sku: { contains: query.search, mode: "insensitive" } },
            ],
          }
        : {}),
    };

    const [total, rows] = await Promise.all([
      this.prisma.product.count({ where }),
      this.prisma.product.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
    ]);

    return {
      data: rows.map(mapProduct),
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
      },
    };
  }

  async create(
    shopId: string,
    moduleId: string,
    userId: string,
    dto: CreateProductDto,
  ): Promise<Product> {
    await this.assertModuleInstalled(shopId, moduleId);
    const product = await this.prisma.product.create({
      data: {
        shopId,
        moduleId,
        name: dto.name,
        sku: dto.sku,
        price: dto.price,
        stock: dto.stock,
        unit: dto.unit,
        category: dto.category,
        imageUrl: dto.imageUrl,
        isActive: dto.isActive ?? true,
        metadata: toJson(dto.metadata),
      },
    });
    await this.audit.log(userId, "product.create", "Product", product.id, {
      shopId,
      moduleId,
    });
    return mapProduct(product);
  }

  async update(
    shopId: string,
    moduleId: string,
    id: string,
    userId: string,
    dto: UpdateProductDto,
  ): Promise<Product> {
    await this.assertOwner(shopId, userId);
    const { metadata, ...rest } = dto;
    const product = await this.prisma.product.update({
      where: { id, shopId, moduleId },
      data: {
        ...rest,
        ...(metadata !== undefined ? { metadata: toJson(metadata) } : {}),
      },
    });
    await this.audit.log(userId, "product.update", "Product", id);
    return mapProduct(product);
  }

  async remove(
    shopId: string,
    moduleId: string,
    id: string,
    userId: string,
  ): Promise<void> {
    await this.assertOwner(shopId, userId);
    await this.prisma.product.delete({ where: { id, shopId, moduleId } });
    await this.audit.log(userId, "product.delete", "Product", id);
  }

  private async assertModuleInstalled(shopId: string, moduleId: string) {
    const installed = await this.prisma.shopPlugin.findUnique({
      where: { shopId_pluginId: { shopId, pluginId: moduleId } },
    });
    if (!installed) throw new ForbiddenException("Module not installed on shop");
  }

  private async assertOwner(shopId: string, userId: string) {
    const shop = await this.prisma.shop.findUnique({ where: { id: shopId } });
    if (!shop) throw new NotFoundException("Shop not found");
    if (shop.ownerId !== userId) throw new ForbiddenException();
  }
}
