"use server";

import { myPrismaClient } from "@/lib/db";
import { revalidatePath } from "next/cache";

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

export const createPost = async (
  prevState: { success: boolean; message: string },
  formData: FormData,
) => {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;

  if (!title) {
    return {
      success: false,
      message: "Title is mandatory",
    };
  }

  try {
    const post = await myPrismaClient.post.createMany({
      data: {
        title,
        description,
      },
    });
    revalidatePath("/");
    console.log("Post submitted");
    return {
      success: true,
      data: post,
    };
  } catch (error) {}
};

export const getAllPosts = async () => {
  try {
    const posts = await myPrismaClient.post.findMany();

    return {
      success: true,
      data: posts,
    };
  } catch (error) {}
};
