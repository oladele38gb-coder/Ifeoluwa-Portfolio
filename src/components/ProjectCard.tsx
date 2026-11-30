import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/data/projects";

export function ProjectCard({ p, tall = false }: { p: CaseStudy; tall?: boolean }) {
  return (
    <Link
      href={`/work/${p.slug}`}
      className="group block overflow-hidden rounded-[22px] border border-line bg-mist transition-all duration-500 hover:-translate-y-1 hover:border-violet-mid hover:shadow-lift"
    >
      <div
        className={`relative overflow-hidden ${tall ? "aspect-[4/4.4]" : "aspect-[4/3.1]"}`}
        style={{ background: `radial-gradient(120% 90% at 50% 0%, #fff 0%, ${p.tint} 60%)` }}
      >
        <div className="absolute inset-x-[7%] top-[9%] bottom-0 overflow-hidden rounded-t-xl border border-b-0 border-white/70 bg-white shadow-[0_20px_50px_-20px_rgb(16_12_32/0.35)] transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-[1.015]">
          <Image
            src={p.cover.src}
            alt={p.cover.alt}
            fill
            sizes="(max-width: 768px) 90vw, 560px"
            className="object-cover object-top"
          />
        </div>
        {p.nda && (
          <span className="absolute right-4 top-4 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-small uppercase tracking-wider text-white backdrop-blur">
            NDA
          </span>
        )}
      </div>
      <div className="flex items-start justify-between gap-4 px-5 py-4">
        <div>
          <h3 className="font-medium tracking-tight">{p.name}</h3>
          <p className="mt-0.5 text-small text-muted">{p.headline}</p>
        </div>
        <span className="mt-0.5 shrink-0 font-mono text-small text-muted">{p.years}</span>
      </div>
    </Link>
  );
}
