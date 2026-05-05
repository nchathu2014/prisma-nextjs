"use client"

import { useActionState } from "react";
import {createPost} from '@/actions/index'

export default function PostForm() {
    const [state, action] = useActionState(createPost,undefined);
  return (
    <form action={action} className="bg-amber-100 p-3 border-lg shadow-sm">
      {state && (
        <p className={state.success ? "text-green-600" : "text-red-600"}>
          {state?.message}
        </p>
      )}
      <h2 className="font-semibold mb-3 text-lg">Add a Post</h2>
      <div>
        <input
          type="text"
          name="title"
          placeholder="Enter your title (*)"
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
  );
}
