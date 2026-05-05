
import {  getAllPosts } from "@/actions";
import PostForm from "@/components/PostForm";
import PostsList from "@/components/PostsList";


export default async function Home() {

  //await seedDB()
  const results = await getAllPosts();
  console.log(results);
  return (
    <div className="container mx-auto max-w-xl p-6 space-y-6">
      {/* <header className="space-y-2 flex flex-col justify-center items-center">
        <h1 className="text-3xl font-semibold">Prisma ORM + Next.JS</h1>
        <p className="text-md">
          Minimal example of showing Prima with Neon in Next.js Server
          Actions{" "}
        </p>
      </header> */}
      <section className="space-y-1">
       
        <PostForm/>
      </section>
      <section>
        <PostsList posts={results?.data} />
      </section>
    </div>
  );
}
