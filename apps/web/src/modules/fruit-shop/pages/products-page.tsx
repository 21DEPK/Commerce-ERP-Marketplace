"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { PageHeader } from "@/shared/components/layout/page-header";
import { DataTable } from "@/shared/components/tables/data-table";
import type {
  CreateProductDto,
  DataTableColumn,
  FormConfig,
  Product,
  ProductFormValues,
} from "@/types";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";
import { Modal } from "@/shared/components/ui/modal";
import { ConfigForm } from "@/shared/components/forms/config-form";
import { useModuleStore } from "@/core/module-loader/module-store";
import { queryKeys } from "@/shared/lib/query-keys";
import { formatCurrency } from "@/shared/lib/utils";
import { fruitProductsService } from "../api/products.service";
import { productSchema, fruitShopPages } from "../config/pages";
import { productFormFields } from "../config/forms";
const productFormConfig: FormConfig = {
  id: "fruit-product-form",
  fields: productFormFields,
  schema: productSchema,
  submitLabel: "Save Product",
};

export function FruitProductsPage() {
  const shopId = useModuleStore((s) => s.activeShopId) ?? "shop-1";
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: queryKeys.products.list(shopId, "fruit-shop", { search }),
    queryFn: () => fruitProductsService.list(shopId, { search }),
  });

  const createMutation = useMutation({
    mutationFn: (values: ProductFormValues) => {
      const payload: CreateProductDto = {
        ...values,
        isActive: values.isActive ?? true,
      };
      return fruitProductsService.create(shopId, payload);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["products", shopId] });
      setModalOpen(false);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, values }: { id: string; values: ProductFormValues }) =>
      fruitProductsService.update(shopId, id, values),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["products", shopId] });
      setModalOpen(false);
      setEditing(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => fruitProductsService.remove(shopId, id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["products", shopId] });
    },
  });

  const columns: DataTableColumn<Product>[] = [
    { id: "name", header: "Product", cell: (r) => <span className="font-medium">{r.name}</span> },
    { id: "sku", header: "SKU", cell: (r) => r.sku },
    { id: "category", header: "Category", cell: (r) => r.category ?? "—" },
    { id: "price", header: "Price", cell: (r) => formatCurrency(r.price) },
    { id: "stock", header: "Stock", cell: (r) => `${r.stock} ${r.unit}` },
    {
      id: "status",
      header: "Status",
      cell: (r) => (
        <Badge variant={r.isActive ? "success" : "outline"}>
          {r.isActive ? "Active" : "Inactive"}
        </Badge>
      ),
    },
    {
      id: "actions",
      header: "",
      cell: (r) => (
        <div className="flex justify-end gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setEditing(r);
              setModalOpen(true);
            }}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => deleteMutation.mutate(r.id)}
          >
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Fruit Products"
        description={fruitShopPages["product-create"]?.description}
        action={
          <Button
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
          >
            <Plus className="h-4 w-4" />
            Add Product
          </Button>
        }
      />

      <DataTable
        columns={columns}
        data={data?.data ?? []}
        isLoading={isLoading}
        searchable
        searchPlaceholder="Search products…"
        onSearch={setSearch}
        rowKey={(r) => r.id}
        page={data?.meta.page}
        totalPages={data?.meta.totalPages}
      />

      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        title={editing ? "Edit Product" : "Add Product"}
      >
        <ConfigForm<ProductFormValues>
          config={productFormConfig}
          defaultValues={
            editing
              ? {
                  name: editing.name,
                  sku: editing.sku,
                  price: editing.price,
                  stock: editing.stock,
                  unit: editing.unit,
                  category: editing.category,
                  isActive: editing.isActive,
                }
              : { isActive: true, unit: "kg" }
          }
          isLoading={createMutation.isPending || updateMutation.isPending}
          onCancel={() => {
            setModalOpen(false);
            setEditing(null);
          }}
          onSubmit={async (values) => {
            const payload = values as ProductFormValues;
            if (editing) {
              await updateMutation.mutateAsync({ id: editing.id, values: payload });
            } else {
              await createMutation.mutateAsync(payload);
            }
          }}
        />
      </Modal>
    </div>
  );
}
