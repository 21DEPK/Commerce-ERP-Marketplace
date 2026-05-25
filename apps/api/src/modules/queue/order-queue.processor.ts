import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Job } from "bullmq";

/** Background jobs — extend for emails, inventory sync, webhooks */
@Processor("orders")
export class OrderQueueProcessor extends WorkerHost {
  async process(job: Job<{ orderId: string; action: string }>) {
    // Placeholder: order notifications, ERP sync, etc.
    console.log(`[orders queue] ${job.data.action} order ${job.data.orderId}`);
    return { ok: true };
  }
}
