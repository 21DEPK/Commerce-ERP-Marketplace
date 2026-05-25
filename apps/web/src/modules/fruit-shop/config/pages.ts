import { z } from "zod";
import type { PluginPageConfig } from "@/types";
import { productFormFields } from "./forms";

export const productSchema = z.object({
  name: z.string().min(2, "Name is required"),
  sku: z.string().min(2, "SKU is required"),
  price: z.coerce.number().positive("Price must be positive"),
  stock: z.coerce.number().int().min(0),
  unit: z.string().min(1, "Unit is required"),
  category: z.string().optional(),
  isActive: z.boolean().default(true),
});

export const fruitShopPages: Record<string, PluginPageConfig> = {
  "product-create": {
    id: "product-create",
    title: "Add Fruit Product",
    description: "Add a new product to your fruit catalog.",
    formFields: productFormFields,
    schema: productSchema,
  },
  "product-edit": {
    id: "product-edit",
    title: "Edit Product",
    formFields: productFormFields,
    schema: productSchema,
  },
};
