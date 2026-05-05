// seed.ts
import "dotenv/config";
import { PrismaClient } from "./generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

console.log("DATABASE_URL:", process.env.DATABASE_URL); // ✅ debug line

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.post.createMany({
    data: [
      { title: "Hello Prisma" },
      { title: "Prisma with Next.JS" },
      { title: "Postgresql" },
    ],
  });
  console.log("[seed] data seeded successfully!");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });