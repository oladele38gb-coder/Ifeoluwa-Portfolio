import Link from "next/link";
import { formatDate, type PostMeta } from "@/lib/blog";

const covers = [
  "radial-gradient(90% 80% at 20% 10%, #c4b2f2 0%, transparent 60%), radial-gradient(80% 90% at 90% 90%, #6d28d9 0%, transparent 55%), #f1ebfd",
  "radial-gradient(90% 80% at 80% 0%, #ede7fb 0%, transparent 60%), radial-gradient(70% 80% at 10% 100%, #a78bfa 0%, transparent 60%), #f7f6fa",
  "radial-gradient(90% 80% at 50% 110%, #6d28d9 0%, transparent 60%), radial-gradient(60% 60% at 80% 20%, #c4b2f2 0%, transparent 70%), #0c0b10",
  "radial-gradient(90% 80% at 0% 0%, #0c0b10 0%, transparent 55%), radial-gradient(90% 90% at 100% 100%, #c4b2f2 0%, transparent 60%), #f1ebfd",
];

export function BlogCard({ post, index = 0 }: { post: PostMeta; index?: number }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] border border-line" style={{ background: covers[index % covers.length] }}>
        <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 font-mono text-small uppercase tracking-wider text-ink backdrop-blur">
          {post.category}
        </span>
        <span className="absolute bottom-4 right-4 flex size-10 translate-y-2 items-center justify-center rounded-full bg-paper text-ink opacity-0 shadow-soft transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          ↗
        </span>
      </div>
      <p className="eyebrow mt-5">
        {formatDate(post.date)} · {post.readTime}
      </p>
      <h3 className="mt-2 text-body font-medium leading-snug tracking-tight transition-colors group-hover:text-violet">{post.title}</h3>
      <p className="mt-2 line-clamp-2 text-small leading-relaxed text-muted">{post.excerpt}</p>
    </Link>
  );
}
