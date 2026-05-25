import { BullModule } from "@nestjs/bullmq";
import { Module } from "@nestjs/common";
import { OrderQueueProcessor } from "./order-queue.processor";

@Module({
  imports: [
    BullModule.registerQueue({ name: "orders" }),
  ],
  providers: [OrderQueueProcessor],
})
export class QueueModule {}
