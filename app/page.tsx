

import { createPost, getAllPosts, seedDB } from "@/actions";
import PostsList from "@/components/PostsList";


export default async function Home() {
 
  //await seedDB()
  const results = await getAllPosts();
  console.log(results);
  return (
    <div className="container mx-auto max-w-xl p-6 space-y-6">
      <header className="space-y-2">
        <h1>Prisma + Next.JS</h1>
        <p>
          Minimal example of showing Prima with Neon in Next.js Server
          Actions{" "}
        </p>
      </header>
      <section className="space-y-1">
       
        <form action={createPost} className="bg-amber-100 p-3 border-lg shadow-sm">
           <h2 className="font-semibold mb-3">Add a Post</h2>
          <div>
            <input
              type="text"
              name="title"
              placeholder="Enter your title"
              className="border rounded-lg border-gray-500 py-2 px-3 mb-2"
            />
          </div>
          <div>
            <textarea
              name="description"
              placeholder="Enter your description"
              className="border rounded-lg border-gray-500 py-2 px-3"
            />
          </div>
          <button
            type="submit"
            className="bg-black py-1 px-3 rounded-2xl text-white hover:cursor-pointer hover:bg-amber-500 "
          >
            Submit
          </button>
        </form>
      </section>
      <section>
        <PostsList posts={results?.data} />
      </section>
    </div>
  );
}
