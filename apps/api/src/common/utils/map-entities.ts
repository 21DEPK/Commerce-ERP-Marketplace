import type { Order, OrderItem, Product, Shop, User } from "@commerce/shared-types";
import type {
  Order as PrismaOrder,
  OrderItem as PrismaOrderItem,
  Product as PrismaProduct,
  Shop as PrismaShop,
  User as PrismaUser,
} from "@prisma/client";

export function mapUser(u: PrismaUser & { shop?: { id: string } | null }): User {
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    role: u.role as User["role"],
    shopId: u.shop?.id,
    createdAt: u.createdAt.toISOString(),
    updatedAt: u.updatedAt.toISOString(),
  };
}

export function mapShop(
  s: PrismaShop & { plugins?: { pluginId: string }[] },
): Shop {
  return {
    id: s.id,
    name: s.name,
    slug: s.slug,
    ownerId: s.ownerId,
    description: s.description ?? undefined,
    installedPlugins: s.plugins?.map((p) => p.pluginId) ?? [],
    createdAt: s.createdAt.toISOString(),
    updatedAt: s.updatedAt.toISOString(),
  };
}

export function mapProduct(p: PrismaProduct): Product {
  return {
    id: p.id,
    shopId: p.shopId,
    moduleId: p.moduleId,
    name: p.name,
    sku: p.sku,
    price: Number(p.price),
    stock: p.stock,
    unit: p.unit,
    category: p.category ?? undefined,
    imageUrl: p.imageUrl ?? undefined,
    isActive: p.isActive,
    metadata: (p.metadata as Record<string, unknown>) ?? undefined,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

export function mapOrder(
  o: PrismaOrder & { items: PrismaOrderItem[] },
): Order {
  return {
    id: o.id,
    shopId: o.shopId,
    moduleId: o.moduleId,
    customerId: o.customerId,
    customerName: o.customerName,
    status: o.status as Order["status"],
    items: o.items.map(mapOrderItem),
    subtotal: Number(o.subtotal),
    tax: Number(o.tax),
    total: Number(o.total),
    notes: o.notes ?? undefined,
    createdAt: o.createdAt.toISOString(),
    updatedAt: o.updatedAt.toISOString(),
  };
}

function mapOrderItem(i: PrismaOrderItem): OrderItem {
  return {
    productId: i.productId,
    productName: i.productName,
    quantity: i.quantity,
    unitPrice: Number(i.unitPrice),
    total: Number(i.total),
  };
}
