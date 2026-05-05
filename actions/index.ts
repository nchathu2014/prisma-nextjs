"use server";

import { myPrismaClient } from "@/lib/db";
import { revalidatePath } from "next/cache";

// export const seedDB = async () => {
//   await myPrismaClient.post.create({
//     data: [
//       { title: "Sample One" },
//       { title: "Sample Two" },
//       { title: "Sample Three" },
//     ],
//   });

//   console.log("[seed] data seeded successfully!");
// };

// actions/index.ts
export const createPost = async (
  prevState: { success: boolean; message: string } | undefined,
  formData: FormData,
): Promise<{ success: boolean; message: string }> => {
  //                            
  const title =  formData.get("title") as string || ''
  const description =  formData.get("description") as string || ''

  if(!title) return({
    success: false, message: "Title is mandatory"
  })

  try {
    await myPrismaClient.post.create({ data: { title, description } });
    revalidatePath("/");
    return { success: true, message: "Post created!" }; // ✅ string only
  } catch (error) {
    return { success: false, message: "Something went wrong" };
  }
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
