import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { BlogCard } from "@/components/BlogCard";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on product design, SEO and building with AI by Ifeoluwa Ajetomobi.",
};

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <Reveal className="pt-16 sm:pt-24">
        <p className="eyebrow">Blog</p>
        <h1 className="display mt-5 max-w-3xl text-5xl font-medium sm:text-7xl">
          Notes on design, SEO <span className="serif-i">&amp; building with AI.</span>
        </h1>
      </Reveal>
      <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.06}>
            <BlogCard post={p} index={i} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
