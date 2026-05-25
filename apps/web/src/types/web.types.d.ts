/**
 * Frontend-only types (React, plugins UI, forms, dashboard).
 * Domain/API types: @commerce/shared-types
 */

import type { LucideIcon } from "lucide-react";
import type {
  ButtonHTMLAttributes,
  ComponentType,
  InputHTMLAttributes,
} from "react";
import type { ZodType } from "zod";
import type { Permission } from "@commerce/shared-types";

export type FormFieldType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "textarea"
  | "select"
  | "checkbox"
  | "date"
  | "currency";

export interface FormFieldOption {
  label: string;
  value: string;
}

export interface FormConfig {
  id: string;
  title?: string;
  description?: string;
  fields: FormFieldConfig[];
  schema: ZodType;
  submitLabel?: string;
}

export interface FormFieldConfig {
  name: string;
  label: string;
  type: FormFieldType;
  placeholder?: string;
  description?: string;
  options?: FormFieldOption[];
  disabled?: boolean;
  colSpan?: 1 | 2;
}

export interface PluginMenuItem {
  id: string;
  label: string;
  href: string;
  icon?: LucideIcon;
  permission?: Permission;
  badge?: string;
  children?: PluginMenuItem[];
}

export interface PluginRoute {
  path: string;
  label: string;
  component: ComponentType;
  permission?: Permission;
}

export interface PluginPageConfig {
  id: string;
  title: string;
  description?: string;
  formFields?: FormFieldConfig[];
  schema?: ZodType;
}

export interface MarketplacePlugin {
  id: string;
  slug: string;
  name: string;
  description: string;
  version: string;
  icon: LucideIcon;
  category: string;
  requiredPermissions: Permission[];
  menu: PluginMenuItem[];
  routes: PluginRoute[];
  pages?: Record<string, PluginPageConfig>;
  widgets?: ComponentType[];
  enabledByDefault?: boolean;
}

export interface ModuleLoaderState {
  installedPluginIds: string[];
  isHydrated: boolean;
}

export interface ModuleRegistryEntry {
  plugin: MarketplacePlugin;
  load: () => Promise<{ default: MarketplacePlugin }>;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  permission?: Permission;
}

export interface SidebarSection {
  title: string;
  items: NavItem[];
}

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "destructive"
  | "outline";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export type BadgeVariant =
  | "default"
  | "success"
  | "warning"
  | "destructive"
  | "outline";

export interface DataTableColumn<T> {
  id: string;
  header: string;
  cell: (row: T) => React.ReactNode;
  className?: string;
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  isLoading?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
  emptyMessage?: string;
  page?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  toolbar?: React.ReactNode;
  rowKey: (row: T) => string;
}

export interface ProductFormValues {
  name: string;
  sku: string;
  price: number;
  stock: number;
  unit: string;
  category?: string;
  isActive: boolean;
}
