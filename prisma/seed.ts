import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

async function main() {
  const products = [
    {
      name: "Mini LPG Cylinder",
      sizeKg: 4,
      price: 950,
      description: "Compact 4kg cylinder, great for small households and travel.",
      imageEmoji: "🛢️",
    },
    {
      name: "Domestic LPG Cylinder (14.2kg)",
      sizeKg: 14,
      price: 1975,
      description: "Standard cylinder for everyday home cooking.",
      imageEmoji: "🔥",
    },
    {
      name: "Commercial LPG Cylinder",
      sizeKg: 45,
      price: 6500,
      description: "45kg cylinder for restaurants, hotels, and businesses.",
      imageEmoji: "🏭",
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { id: `seed-${product.sizeKg}kg` },
      update: {},
      create: { id: `seed-${product.sizeKg}kg`, ...product },
    });
  }

  const adminPhone = "9800000000";
  const existingAdmin = await prisma.user.findUnique({ where: { phone: adminPhone } });
  if (!existingAdmin) {
    await prisma.user.create({
      data: {
        name: "Admin",
        phone: adminPhone,
        passwordHash: await bcrypt.hash("admin123", 10),
        role: "ADMIN",
      },
    });
    console.log(`Created demo admin: phone ${adminPhone}, password admin123`);
  }

  console.log("Seed complete.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
