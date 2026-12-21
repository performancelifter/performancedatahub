import { notFound } from "next/navigation";
import { blogPosts, getBlogPost } from "../../blog-posts";
import BlogPostContent from "../blog-post-content";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({
  params,
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  return <BlogPostContent post={post} />;
}
