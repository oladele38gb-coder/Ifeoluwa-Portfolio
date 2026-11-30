import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, type Img, type Section } from "@/data/projects";
import { Reveal } from "@/components/Reveal";
import { ProjectCard } from "@/components/ProjectCard";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return {};
  return { title: c.name, description: c.intro, openGraph: { images: [c.cover.src] } };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const idx = caseStudies.findIndex((x) => x.slug === slug);
  if (idx === -1) notFound();
  const c = caseStudies[idx];
  const others = [1, 2].map((n) => caseStudies[(idx + n) % caseStudies.length]);

  return (
    <article>
      {/* Header */}
      <header className="mx-auto max-w-6xl px-5 pt-12 sm:px-8 sm:pt-16">
        <Link href="/work" className="eyebrow hover:!text-violet">
          ← All projects
        </Link>
        <Reveal className="mt-10">
          <div className="flex flex-wrap items-center gap-2">
            {c.tags.map((t) => (
              <span key={t} className="rounded-full bg-violet-soft px-3 py-1 font-mono text-small uppercase tracking-wider text-violet">
                {t}
              </span>
            ))}
            {c.nda && (
              <span className="rounded-full bg-ink px-3 py-1 font-mono text-small uppercase tracking-wider text-white">NDA restricted</span>
            )}
          </div>
          <h1 className="display mt-6 max-w-4xl text-display font-medium">
            {c.name}: <span className="serif-i">{c.headline.charAt(0).toLowerCase() + c.headline.slice(1)}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-body leading-relaxed text-muted">{c.intro}</p>
          {c.links && (
            <div className="mt-8 flex flex-wrap gap-3">
              {c.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-ink px-5 py-3 text-small font-medium text-white transition-all hover:bg-violet hover:shadow-lift"
                >
                  {l.label} ↗
                </a>
              ))}
            </div>
          )}
        </Reveal>
      </header>

      {/* Cover */}
      <Reveal className="mx-auto mt-14 max-w-6xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-[28px] p-4 sm:p-10" style={{ background: `radial-gradient(120% 90% at 50% 0%, #fff 0%, ${c.tint} 65%)` }}>
          <Image
            src={c.cover.src}
            alt={c.cover.alt}
            width={c.cover.w}
            height={c.cover.h}
            sizes="(max-width: 1200px) 92vw, 1100px"
            priority
            className="w-full rounded-xl shadow-[0_30px_70px_-30px_rgb(16_12_32/0.4)]"
          />
        </div>
      </Reveal>

      {/* Meta */}
      <div className="mx-auto mt-12 max-w-6xl px-5 sm:px-8">
        <dl className="grid grid-cols-2 gap-6 border-y border-line py-8 md:grid-cols-4">
          <div>
            <dt className="eyebrow">Role</dt>
            <dd className="mt-2 text-small">{c.roles.join(", ")}</dd>
          </div>
          {c.meta.slice(0, 3).map((m) => (
            <div key={m.label}>
              <dt className="eyebrow">{m.label}</dt>
              <dd className="mt-2 space-y-0.5 text-small">
                {m.items.map((it) => (
                  <span key={it} className="block">
                    {it}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Challenge / solution */}
      <div className="mx-auto mt-16 grid max-w-6xl gap-12 px-5 sm:px-8 md:grid-cols-2">
        <Reveal>
          <p className="eyebrow">The challenge</p>
          <p className="mt-4 text-body leading-relaxed text-ink-2">{c.challenge}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="eyebrow">The solution</p>
          <p className="mt-4 text-body leading-relaxed text-ink-2">{c.solution}</p>
        </Reveal>
      </div>

      {/* Results */}
      <Reveal className="mx-auto mt-16 max-w-6xl px-5 sm:px-8">
        <div className="rounded-[28px] bg-ink p-8 text-white sm:p-12">
          <p className="eyebrow !text-white/50">The result</p>
          <p className="display mt-4 max-w-3xl text-display font-medium">{c.result}</p>
          {c.stats && (
            <dl className="mt-10 grid gap-8 md:grid-cols-2">
              {c.stats.map((s) => (
                <div key={s.label} className="flex flex-col border-t border-white/15 pt-5">
                  <dt className="order-2 mt-2 text-small text-white/60">{s.label}</dt>
                  <dd className="order-1 text-display font-medium tracking-tight text-violet-mid">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </Reveal>

      {/* Sections */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {c.sections.map((s, i) => (
          <CaseSection key={s.title} s={s} n={i + 1} />
        ))}

        <Reveal className="mt-24 grid gap-6 border-t border-line pt-12 md:grid-cols-[220px_1fr]">
          <h2 className="eyebrow pt-1.5">What I learned</h2>
          <div className="space-y-5">
            {c.learned.map((l) => (
              <p key={l} className="text-body font-medium leading-snug text-ink">
                “{l}”
              </p>
            ))}
          </div>
        </Reveal>

        <section className="mt-28">
          <h2 className="text-body font-medium">More case studies</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-8">
            {others.map((p) => (
              <ProjectCard key={p.slug} p={p} />
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}

function CaseSection({ s, n }: { s: Section; n: number }) {
  return (
    <section className="mt-24 grid gap-8 md:grid-cols-[220px_1fr]">
      <Reveal>
        <p className="font-mono text-small text-violet">{String(n).padStart(2, "0")}</p>
        <h2 className="mt-2 text-body font-medium tracking-tight">{s.title}</h2>
      </Reveal>

      <div className="min-w-0 space-y-10">
        {(s.lead || s.body) && (
          <Reveal className="space-y-4">
            {s.lead && <p className="text-body font-medium leading-snug tracking-tight">{s.lead}</p>}
            {s.body?.map((b) => (
              <p key={b} className="text-body leading-relaxed text-muted">
                {b}
              </p>
            ))}
          </Reveal>
        )}

        {s.quotes && (
          <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.quotes.map((g) => (
              <div key={g.heading} className="rounded-2xl bg-mist p-5">
                <p className="eyebrow">{g.heading}</p>
                <ul className="mt-4 space-y-2">
                  {g.items.map((q) => (
                    <li key={q} className="rounded-xl rounded-tl-sm bg-paper px-3.5 py-2.5 text-small text-ink-2 shadow-soft">
                      “{q}”
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        )}

        {s.lists && (
          <Reveal className={`grid gap-4 ${s.lists.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
            {s.lists.map((g) => (
              <div key={g.heading} className="rounded-2xl border border-line p-5">
                <p className="font-medium">{g.heading}</p>
                <ul className="mt-3 space-y-2">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-small leading-relaxed text-muted">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-violet" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        )}

        {s.options && (
          <Reveal className="grid gap-4 md:grid-cols-3">
            {s.options.map((o) => (
              <div
                key={o.label}
                className={`rounded-2xl p-5 ${o.chosen ? "bg-violet text-white shadow-lift" : "border border-line bg-paper"}`}
              >
                <p className={`font-mono text-small uppercase tracking-wider ${o.chosen ? "text-white/70" : "text-muted"}`}>{o.label}</p>
                <p className="mt-3 font-medium leading-snug">{o.title}</p>
                <p className={`mt-2 text-small leading-relaxed ${o.chosen ? "text-white/80" : "text-muted"}`}>{o.text}</p>
              </div>
            ))}
          </Reveal>
        )}

        {s.images && <Gallery images={s.images} />}

        {s.nda && (
          <div className="flex items-center gap-3 rounded-2xl border border-dashed border-line px-5 py-4 text-small text-muted">
            <svg viewBox="0 0 16 16" className="size-4 shrink-0 text-violet" aria-hidden="true">
              <path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2M3.5 7h9v7h-9z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
            {s.nda}
          </div>
        )}
      </div>
    </section>
  );
}

function Gallery({ images }: { images: Img[] }) {
  return (
    <div className="space-y-8">
      {images.map((img) => (
        <Reveal key={img.src}>
          <figure>
            <div className="overflow-hidden rounded-2xl border border-line bg-mist p-2 sm:p-3">
              <Image
                src={img.src}
                alt={img.alt}
                width={img.w}
                height={img.h}
                sizes="(max-width: 1100px) 92vw, 860px"
                unoptimized={img.src.endsWith(".svg")}
                className="w-full rounded-xl bg-white"
              />
            </div>
            {img.caption && <figcaption className="mt-3 text-small text-muted">{img.caption}</figcaption>}
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
