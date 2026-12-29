"use client";
import { Posts } from "../shared";
export default function Blog() {
  return (
    <main className="blog-index">
      <div className="wrap">
        <h1>Blog</h1>
        <Posts />
      </div>
    </main>
  );
}
