import type { FormFieldConfig } from "@/types";

export const productFormFields: FormFieldConfig[] = [
  { name: "name", label: "Product Name", type: "text", placeholder: "Alphonso Mango", colSpan: 2 },
  { name: "sku", label: "SKU", type: "text", placeholder: "FR-MNG-001" },
  {
    name: "category",
    label: "Category",
    type: "select",
    options: [
      { label: "Tropical", value: "Tropical" },
      { label: "Temperate", value: "Temperate" },
      { label: "Citrus", value: "Citrus" },
      { label: "Berries", value: "Berries" },
    ],
  },
  { name: "price", label: "Price (₹)", type: "currency", placeholder: "0.00" },
  { name: "stock", label: "Stock", type: "number", placeholder: "0" },
  {
    name: "unit",
    label: "Unit",
    type: "select",
    options: [
      { label: "kg", value: "kg" },
      { label: "piece", value: "piece" },
      { label: "dozen", value: "dozen" },
      { label: "box", value: "box" },
    ],
  },
  { name: "isActive", label: "Active listing", type: "checkbox" },
];
