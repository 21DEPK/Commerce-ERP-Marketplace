import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import type { Order, PaginatedResponse } from "@commerce/shared-types";
import { PrismaService } from "../../prisma/prisma.service";
import { mapOrder } from "../../common/utils/map-entities";
import { AuditService } from "../audit/audit.service";
import { UpdateOrderStatusDto } from "./dto/update-order-status.dto";

@Injectable()
export class OrdersService {
  constructor(
    private prisma: PrismaService,
    private audit: AuditService,
  ) {}

  async list(
    shopId: string,
    moduleId: string,
    query: { page?: number; limit?: number },
  ): Promise<PaginatedResponse<Order>> {
    const page = query.page ?? 1;
    const limit = Math.min(query.limit ?? 10, 100);
    const where = { shopId, moduleId };

    const [total, rows] = await Promise.all([
      this.prisma.order.count({ where }),
      this.prisma.order.findMany({
        where,
        include: { items: true },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
    ]);

    return {
      data: rows.map(mapOrder),
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) || 1 },
    };
  }

  async updateStatus(
    shopId: string,
    moduleId: string,
    id: string,
    userId: string,
    dto: UpdateOrderStatusDto,
  ): Promise<Order> {
    await this.assertSeller(shopId, userId);
    const order = await this.prisma.order.update({
      where: { id, shopId, moduleId },
      data: { status: dto.status },
      include: { items: true },
    });
    await this.audit.log(userId, "order.status", "Order", id, {
      status: dto.status,
    });
    return mapOrder(order);
  }

  private async assertSeller(shopId: string, userId: string) {
    const shop = await this.prisma.shop.findUnique({ where: { id: shopId } });
    if (!shop) throw new NotFoundException("Shop not found");
    if (shop.ownerId !== userId) throw new ForbiddenException();
  }
}
