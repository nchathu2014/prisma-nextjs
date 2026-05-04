"use server";

import { myPrismaClient } from "@/lib/db";

export const seedDB = async () => {
  await myPrismaClient.post.createMany({
    data: [
      { title: "Sample One" },
      { title: "Sample Two" },
      { title: "Sample Three" },
    ],
  });

  console.log("[seed] data seeded successfully!");
};
