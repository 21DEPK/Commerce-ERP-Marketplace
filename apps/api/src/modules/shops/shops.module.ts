import { Module } from "@nestjs/common";
import { ShopsController } from "./shops.controller";
import { ShopsService } from "./shops.service";
import { AuditModule } from "../audit/audit.module";

@Module({
  imports: [AuditModule],
  controllers: [ShopsController],
  providers: [ShopsService],
  exports: [ShopsService],
})
export class ShopsModule {}
