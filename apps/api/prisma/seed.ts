import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("demo123", 10);

  const seller = await prisma.user.upsert({
    where: { email: "seller@demo.com" },
    update: {},
    create: {
      email: "seller@demo.com",
      name: "Demo Seller",
      role: "seller",
      passwordHash,
    },
  });

  await prisma.user.upsert({
    where: { email: "admin@demo.com" },
    update: {},
    create: {
      email: "admin@demo.com",
      name: "Demo Admin",
      role: "admin",
      passwordHash,
    },
  });

  await prisma.user.upsert({
    where: { email: "customer@demo.com" },
    update: {},
    create: {
      email: "customer@demo.com",
      name: "Demo Customer",
      role: "customer",
      passwordHash,
    },
  });

  await prisma.plugin.upsert({
    where: { id: "fruit-shop" },
    update: {},
    create: {
      id: "fruit-shop",
      slug: "fruit-shop",
      name: "Fruit Shop",
      description: "Fresh fruit catalog and orders",
      version: "1.0.0",
      category: "food",
    },
  });

  const shop = await prisma.shop.upsert({
    where: { ownerId: seller.id },
    update: {},
    create: {
      name: "Fresh Harvest",
      slug: "fresh-harvest",
      description: "Premium fruits",
      ownerId: seller.id,
      plugins: { create: { pluginId: "fruit-shop" } },
    },
    include: { plugins: true },
  });

  await prisma.product.upsert({
    where: {
      shopId_moduleId_sku: {
        shopId: shop.id,
        moduleId: "fruit-shop",
        sku: "FR-MNG-001",
      },
    },
    update: {},
    create: {
      shopId: shop.id,
      moduleId: "fruit-shop",
      name: "Alphonso Mango",
      sku: "FR-MNG-001",
      price: 450,
      stock: 120,
      unit: "kg",
      category: "Tropical",
    },
  });

  console.log("Seed complete. Demo: seller@demo.com / demo123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
