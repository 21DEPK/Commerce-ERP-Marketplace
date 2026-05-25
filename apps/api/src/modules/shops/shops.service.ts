import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { Prisma } from "@prisma/client";
import type { Shop } from "@commerce/shared-types";
import { PrismaService } from "../../prisma/prisma.service";

const toJson = (v?: Record<string, unknown>): Prisma.InputJsonValue =>
  (v ?? {}) as Prisma.InputJsonValue;
import { mapShop } from "../../common/utils/map-entities";
import { AuditService } from "../audit/audit.service";
import { CreateShopDto } from "./dto/create-shop.dto";
import { InstallPluginDto } from "./dto/install-plugin.dto";

@Injectable()
export class ShopsService {
  constructor(
    private prisma: PrismaService,
    private audit: AuditService,
  ) {}

  async create(ownerId: string, dto: CreateShopDto): Promise<Shop> {
    const existing = await this.prisma.shop.findUnique({ where: { ownerId } });
    if (existing) throw new ConflictException("Seller already has a shop");

    const slug = dto.name
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");

    const shop = await this.prisma.shop.create({
      data: {
        name: dto.name,
        slug: `${slug}-${Date.now()}`,
        description: dto.description,
        ownerId,
        plugins: {
          create: { pluginId: "fruit-shop" },
        },
      },
      include: { plugins: true },
    });

    await this.audit.log(ownerId, "shop.create", "Shop", shop.id);
    return mapShop(shop);
  }

  async findOne(id: string, userId: string, role: string): Promise<Shop> {
    const shop = await this.prisma.shop.findUnique({
      where: { id },
      include: { plugins: true },
    });
    if (!shop) throw new NotFoundException("Shop not found");
    if (role !== "admin" && shop.ownerId !== userId) {
      throw new ForbiddenException();
    }
    return mapShop(shop);
  }

  async installPlugin(
    shopId: string,
    userId: string,
    dto: InstallPluginDto,
  ): Promise<Shop> {
    await this.assertOwner(shopId, userId);
    const plugin = await this.prisma.plugin.findUnique({
      where: { id: dto.pluginId },
    });
    if (!plugin) throw new NotFoundException("Plugin not found");

    await this.prisma.shopPlugin.upsert({
      where: {
        shopId_pluginId: { shopId, pluginId: dto.pluginId },
      },
      create: {
        shopId,
        pluginId: dto.pluginId,
        config: toJson(dto.config),
      },
      update: { config: toJson(dto.config) },
    });

    await this.audit.log(userId, "plugin.install", "ShopPlugin", dto.pluginId, {
      shopId,
    });
    return this.getShopWithPlugins(shopId);
  }

  async uninstallPlugin(
    shopId: string,
    userId: string,
    pluginId: string,
  ): Promise<Shop> {
    await this.assertOwner(shopId, userId);
    await this.prisma.shopPlugin.deleteMany({
      where: { shopId, pluginId },
    });
    await this.audit.log(userId, "plugin.uninstall", "ShopPlugin", pluginId, {
      shopId,
    });
    return this.getShopWithPlugins(shopId);
  }

  private async getShopWithPlugins(shopId: string): Promise<Shop> {
    const shop = await this.prisma.shop.findUniqueOrThrow({
      where: { id: shopId },
      include: { plugins: true },
    });
    return mapShop(shop);
  }

  private async assertOwner(shopId: string, userId: string) {
    const shop = await this.prisma.shop.findUnique({ where: { id: shopId } });
    if (!shop) throw new NotFoundException("Shop not found");
    if (shop.ownerId !== userId) throw new ForbiddenException();
  }
}
