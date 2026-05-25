import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import type { AuditLog } from "@commerce/shared-types";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class AuditService {
  constructor(private prisma: PrismaService) {}

  async log(
    userId: string,
    action: string,
    entity: string,
    entityId: string,
    metadata?: Record<string, unknown>,
  ) {
    await this.prisma.auditLog.create({
      data: {
        userId,
        action,
        entity,
        entityId,
        metadata: (metadata ?? {}) as Prisma.InputJsonValue,
      },
    });
  }

  async findRecent(limit = 50): Promise<AuditLog[]> {
    const rows = await this.prisma.auditLog.findMany({
      take: limit,
      orderBy: { createdAt: "desc" },
    });
    return rows.map((r) => ({
      id: r.id,
      userId: r.userId,
      action: r.action,
      entity: r.entity,
      entityId: r.entityId,
      metadata: (r.metadata as Record<string, unknown>) ?? undefined,
      createdAt: r.createdAt.toISOString(),
    }));
  }
}
