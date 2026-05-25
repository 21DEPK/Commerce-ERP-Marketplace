import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { AdjustInventoryDto } from "./dto/adjust-inventory.dto";

@Injectable()
export class InventoryService {
  constructor(private prisma: PrismaService) {}

  async adjust(
    shopId: string,
    moduleId: string,
    dto: AdjustInventoryDto,
  ) {
    const product = await this.prisma.product.findFirst({
      where: { id: dto.productId, shopId, moduleId },
    });
    if (!product) throw new NotFoundException("Product not found");

    const updated = await this.prisma.product.update({
      where: { id: product.id },
      data: { stock: { increment: dto.quantityDelta } },
    });

    await this.prisma.inventoryLog.create({
      data: {
        shopId,
        moduleId,
        productId: dto.productId,
        quantityDelta: dto.quantityDelta,
        reason: dto.reason,
      },
    });

    return { productId: updated.id, stock: updated.stock };
  }
}
