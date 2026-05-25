/**
 * Shared domain types — consumed by apps/web and apps/api.
 * Frontend-only types (React, Lucide, forms UI) live in apps/web.
 */

/* =============================================================================
 * Permissions
 * ============================================================================= */

export type Role = "customer" | "seller" | "admin";

export type Permission =
  | "shop:create"
  | "shop:manage"
  | "plugin:install"
  | "plugin:uninstall"
  | "product:read"
  | "product:write"
  | "order:read"
  | "order:write"
  | "order:manage"
  | "user:manage"
  | "module:access";

/* =============================================================================
 * Common
 * ============================================================================= */

export type ID = string;

export type SortDirection = "asc" | "desc";

export interface PaginatedMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginatedMeta;
}

export interface ApiErrorBody {
  message: string;
  code?: string;
  errors?: Record<string, string[]>;
}

export interface ListParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortDir?: SortDirection;
}

/* =============================================================================
 * API envelope
 * ============================================================================= */

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

/* =============================================================================
 * Auth
 * ============================================================================= */

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  shopId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface JwtPayload {
  sub: string;
  email: string;
  name: string;
  role: Role;
  shopId?: string;
  exp: number;
  iat: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  name: string;
  role?: Role;
}

export interface AuthSessionUser {
  id: string;
  email: string;
  name: string;
  role: Role;
  shopId?: string;
}

export interface AuthSession {
  user: AuthSessionUser;
  accessToken: string;
  refreshToken: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

/* =============================================================================
 * Domain entities
 * ============================================================================= */

export interface Shop {
  id: string;
  name: string;
  slug: string;
  ownerId: string;
  description?: string;
  installedPlugins: string[];
  createdAt: string;
  updatedAt?: string;
}

export interface CreateShopDto {
  name: string;
  description?: string;
}

export interface Product {
  id: string;
  shopId: string;
  moduleId: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  unit: string;
  category?: string;
  imageUrl?: string;
  isActive: boolean;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductDto {
  name: string;
  sku: string;
  price: number;
  stock: number;
  unit: string;
  category?: string;
  imageUrl?: string;
  isActive?: boolean;
  metadata?: Record<string, unknown>;
}

export interface UpdateProductDto extends Partial<CreateProductDto> {}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Order {
  id: string;
  shopId: string;
  moduleId: string;
  customerId: string;
  customerName: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateOrderStatusDto {
  status: OrderStatus;
}

export interface InventoryAdjustmentDto {
  productId: string;
  quantityDelta: number;
  reason?: string;
}

/* =============================================================================
 * Plugins (API / registry — no React)
 * ============================================================================= */

export interface PluginCatalogItem {
  id: string;
  slug: string;
  name: string;
  description: string;
  version: string;
  category: string;
  requiredPermissions: Permission[];
  enabledByDefault?: boolean;
}

export interface InstalledPlugin {
  pluginId: string;
  shopId: string;
  installedAt: string;
  config?: Record<string, unknown>;
}

export interface InstallPluginDto {
  pluginId: string;
  config?: Record<string, unknown>;
}

/* =============================================================================
 * Audit
 * ============================================================================= */

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  entity: string;
  entityId: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

/* =============================================================================
 * File upload
 * ============================================================================= */

export interface UploadedFile {
  id: string;
  url: string;
  filename: string;
  mimeType: string;
  size: number;
}
