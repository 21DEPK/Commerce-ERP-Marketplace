"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FormattedDate } from "@/shared/components/display/formatted-date";
import { PageHeader } from "@/shared/components/layout/page-header";
import { DataTable } from "@/shared/components/tables/data-table";
import { Badge } from "@/shared/components/ui/badge";
import { useModuleStore } from "@/core/module-loader/module-store";
import { queryKeys } from "@/shared/lib/query-keys";
import { formatCurrency } from "@/shared/lib/utils";
import type { BadgeVariant, DataTableColumn, Order, OrderStatus } from "@/types";
import { fruitOrdersService } from "../api/orders.service";

const STATUS_VARIANT: Record<OrderStatus, BadgeVariant> = {
  pending: "warning",
  confirmed: "default",
  processing: "default",
  shipped: "default",
  delivered: "success",
  cancelled: "destructive",
};

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  pending: "confirmed",
  confirmed: "processing",
  processing: "shipped",
  shipped: "delivered",
};

export function FruitOrdersPage() {
  const shopId = useModuleStore((s) => s.activeShopId) ?? "shop-1";
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: queryKeys.orders.list(shopId, "fruit-shop"),
    queryFn: () => fruitOrdersService.list(shopId),
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: OrderStatus }) =>
      fruitOrdersService.updateStatus(shopId, id, status),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["orders", shopId] });
    },
  });

  const columns: DataTableColumn<Order>[] = [
    { id: "id", header: "Order", cell: (r) => <span className="font-mono text-xs">{r.id}</span> },
    { id: "customer", header: "Customer", cell: (r) => r.customerName },
    {
      id: "items",
      header: "Items",
      cell: (r) => r.items.map((i) => i.productName).join(", "),
    },
    { id: "total", header: "Total", cell: (r) => formatCurrency(r.total) },
    {
      id: "status",
      header: "Status",
      cell: (r) => (
        <Badge variant={STATUS_VARIANT[r.status]}>{r.status}</Badge>
      ),
    },
    {
      id: "date",
      header: "Date",
      cell: (r) => <FormattedDate value={r.createdAt} />,
    },
    {
      id: "actions",
      header: "",
      cell: (r) => {
        const next = NEXT_STATUS[r.status];
        if (!next) return null;
        return (
          <button
            type="button"
            className="text-sm font-medium text-primary hover:underline"
            onClick={() => statusMutation.mutate({ id: r.id, status: next })}
          >
            Mark {next}
          </button>
        );
      },
    },
  ];

  return (
    <div>
      <PageHeader
        title="Fruit Orders"
        description="Track and update order fulfillment status."
      />
      <DataTable
        columns={columns}
        data={data?.data ?? []}
        isLoading={isLoading}
        rowKey={(r) => r.id}
        emptyMessage="No orders yet."
      />
    </div>
  );
}
