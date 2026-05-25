import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { BullModule } from "@nestjs/bullmq";
import { PrismaModule } from "./prisma/prisma.module";
import { AuthModule } from "./modules/auth/auth.module";
import { ShopsModule } from "./modules/shops/shops.module";
import { ProductsModule } from "./modules/products/products.module";
import { OrdersModule } from "./modules/orders/orders.module";
import { InventoryModule } from "./modules/inventory/inventory.module";
import { PluginsModule } from "./modules/plugins/plugins.module";
import { UploadsModule } from "./modules/uploads/uploads.module";
import { AuditModule } from "./modules/audit/audit.module";
import { QueueModule } from "./modules/queue/queue.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    BullModule.forRoot({
      connection: { url: process.env.REDIS_URL ?? "redis://localhost:6379" },
    }),
    PrismaModule,
    QueueModule,
    AuthModule,
    ShopsModule,
    ProductsModule,
    OrdersModule,
    InventoryModule,
    PluginsModule,
    UploadsModule,
    AuditModule,
  ],
})
export class AppModule {}
