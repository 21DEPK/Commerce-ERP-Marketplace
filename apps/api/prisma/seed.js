"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const prisma = new client_1.PrismaClient();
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
//# sourceMappingURL=seed.js.map