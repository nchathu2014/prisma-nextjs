import React from "react";

export default function PostsList({ posts }: { posts: any }) {
  console.log(posts);
  return (
    <div className="container">
      {posts?.map((post: any) => (
        <div
          key={post?.id}
          className="flex flex-row justify-between border rounded-sm py-2 px-3 mb-1 bg-black text-white shadow-sm"
        >
          <div className="flex flex-col ">
            <div className="text-amber-200 font-semibold">{post?.title}</div>
            <div className="text-sm">{post?.description || ""}</div>
          </div>
          <div className="text-xs">
            {post?.createdAt
              ? new Date(post?.createdAt).toLocaleDateString()
              : ""}
          </div>
        </div>
      ))}
    </div>
  );
}
