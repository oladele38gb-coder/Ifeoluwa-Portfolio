import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";
import { site } from "@/data/site";
import { BlogCard } from "@/components/BlogCard";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const more = getAllPosts()
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  return (
    <article className="px-5 sm:px-8">
      <header className="mx-auto max-w-3xl pt-12 sm:pt-16">
        <Link href="/blog" className="eyebrow hover:!text-violet">
          ← All articles
        </Link>
        <p className="eyebrow mt-10">
          <span className="text-violet">{post.category}</span> · {formatDate(post.date)} · {post.readTime}
        </p>
        <h1 className="display mt-5 text-display font-medium">{post.title}</h1>
        <p className="mt-6 text-body leading-relaxed text-muted">{post.excerpt}</p>
        <div className="mt-8 flex items-center gap-3 border-y border-line py-5">
          <Image src="/img/ife-avatar.jpg" alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
          <div>
            <p className="text-small font-medium">{site.name}</p>
            <p className="text-small text-muted">{site.role}</p>
          </div>
          {post.sample && (
            <span className="ml-auto rounded-full border border-dashed border-violet-mid px-2.5 py-1 font-mono text-small uppercase tracking-wider text-violet">
              Sample post
            </span>
          )}
        </div>
      </header>

      <div className="prose-ife mx-auto mt-12 max-w-3xl" dangerouslySetInnerHTML={{ __html: post.html }} />

      {more.length > 0 && (
        <section className="mx-auto mt-28 max-w-6xl">
          <h2 className="text-body font-medium">Keep reading</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {more.map((p, i) => (
              <BlogCard key={p.slug} post={p} index={i + 1} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
