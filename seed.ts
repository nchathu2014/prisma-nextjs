import "dotenv/config";
import { myPrismaClient } from "./lib/db";

async function main() {
  await myPrismaClient.post.createMany({
    data: [
      { title: "Hello Prisma" },
      { title: "Prisma with Next.JS" },
      { title: "Postgresql" },
    ],
  });

  console.log("[seed] data seeded successfully!");
}

main()
  .catch((error) => console.log(error))
  .finally(() => myPrismaClient.$disconnect());
