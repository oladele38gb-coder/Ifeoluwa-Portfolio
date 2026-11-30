import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  behance,
  bestWork,
  linkLabel,
  moreWork,
  otherCaseStudies,
  otherSelectedWork,
  type Showcase,
} from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies and selected projects by Ifeoluwa Ajetomobi: fintech dashboards, AI-built products, WordPress and Next.js sites.",
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <Reveal className="pt-16 sm:pt-24">
        <p className="eyebrow">Work · 2022–2026</p>
        <h1 className="display mt-5 max-w-4xl text-display font-medium">
          Products I&apos;ve designed,{" "}
          <span className="serif-i">and shipped.</span>
        </h1>
        <p className="mt-6 max-w-xl text-body text-muted">
          My ten strongest projects first, from fintech dashboards to AI-built
          products. Case studies walk through the problem, the process and the
          results.
        </p>
      </Reveal>

      <section className="mt-16">
        <h2 className="text-body font-medium">
          Best work <span className="text-muted">· {bestWork.length}</span>
        </h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {bestWork.map((p, i) => {
            const wide = i < 2 || i >= 8;
            return (
              <Reveal
                as="li"
                key={p.id}
                delay={(i % 3) * 0.06}
                className={wide ? "lg:col-span-3" : "lg:col-span-2"}
              >
                <BestCard p={p} wide={wide} />
              </Reveal>
            );
          })}
        </ul>
      </section>

      {otherCaseStudies.length > 0 && (
        <section className="mt-28">
          <Reveal>
            <h2 className="text-body font-medium">
              More case studies{" "}
              <span className="text-muted">· {otherCaseStudies.length}</span>
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {otherCaseStudies.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.06}>
                <ProjectCard p={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="mt-28">
        <Reveal>
          <h2 className="text-body font-medium">
            Selected work{" "}
            <span className="text-muted">· {otherSelectedWork.length}</span>
          </h2>
          <p className="mt-2 max-w-lg text-muted">
            Shorter projects that show my range across UI/UX, WordPress and
            Next.js.
          </p>
        </Reveal>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {otherSelectedWork.map((p, i) => (
            <Reveal as="li" key={p.name} delay={(i % 3) * 0.06}>
              <SmallCard href={p.href}>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={p.image!}
                    alt={`${p.name} project preview`}
                    fill
                    sizes="(max-width: 640px) 90vw, 380px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-medium">{p.name}</h3>
                    <span className="font-mono text-small text-muted">
                      {p.year}
                    </span>
                  </div>
                  <p className="mt-1.5 text-small leading-relaxed text-muted">
                    {p.blurb}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2.5">
                    <span className="rounded-full bg-violet-soft px-2.5 py-1 font-mono text-small uppercase tracking-wider text-violet">
                      {p.stack}
                    </span>
                    {p.href && (
                      <span className="whitespace-nowrap text-small font-medium text-ink transition-colors group-hover:text-violet">
                        {linkLabel(p.href)} ↗
                      </span>
                    )}
                  </div>
                </div>
              </SmallCard>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="mt-28">
        <Reveal>
          <h2 className="text-body font-medium">More work</h2>
          <p className="mt-2 max-w-lg text-muted">
            A quick list of other sites and tools I&apos;ve designed or built.
          </p>
        </Reveal>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {moreWork.map((p) => {
            const inner = (
              <>
                <span className="relative size-9 shrink-0 overflow-hidden rounded-lg border border-line bg-white">
                  <Image
                    src={p.icon!}
                    alt=""
                    fill
                    sizes="36px"
                    unoptimized={p.icon!.endsWith(".svg")}
                    className="object-contain p-1"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{p.name}</span>
                  <span className="block text-small text-muted">{p.category}</span>
                </span>
                <span className="hidden rounded-full border border-line px-2.5 py-1 font-mono text-small uppercase tracking-wider text-muted sm:inline">
                  {p.stack}
                </span>
                <span className="w-12 text-right font-mono text-small text-muted">
                  {p.year}
                </span>
                <span className="w-5 text-right text-muted transition-colors group-hover:text-violet">
                  {p.href ? "↗" : ""}
                </span>
              </>
            );
            return (
              <li key={p.name}>
                {p.href ? (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 px-1 py-4 transition-colors hover:bg-mist"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="flex items-center gap-4 px-1 py-4">
                    {inner}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-small text-muted">
          Playground explorations live on{" "}
          <a
            href={behance}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink underline underline-offset-4 hover:text-violet"
          >
            Behance ↗
          </a>
        </p>
      </section>
    </div>
  );
}

function BestCard({ p, wide }: { p: Showcase; wide: boolean }) {
  const body = (
    <>
      <div
        className={`relative overflow-hidden ${wide ? "aspect-[16/10]" : "aspect-[4/3]"}`}
        style={{ background: p.tint }}
      >
        <Image
          src={p.image}
          alt={`${p.name} project preview`}
          fill
          sizes={
            wide
              ? "(max-width: 640px) 90vw, 560px"
              : "(max-width: 640px) 90vw, 380px"
          }
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
        />
        {p.caseStudy && (
          <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-2.5 py-1 font-mono text-small uppercase tracking-wider text-white backdrop-blur">
            Case study
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-medium tracking-tight group-hover:text-violet">
            {p.name}
          </h3>
          <span className="shrink-0 font-mono text-small text-muted">
            {p.year}
          </span>
        </div>
        <p className="mt-1.5 text-small leading-relaxed text-muted">{p.blurb}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2.5">
          <span className="rounded-full bg-violet-soft px-2.5 py-1 font-mono text-small uppercase tracking-wider text-violet">
            {p.tag}
          </span>
          {(p.caseStudy || p.href) && (
            <span className="whitespace-nowrap text-small font-medium text-ink transition-colors group-hover:text-violet">
              {p.caseStudy ? "Read case study →" : `${linkLabel(p.href!)} ↗`}
            </span>
          )}
        </div>
      </div>
    </>
  );
  const cls =
    "group block h-full scroll-mt-28 overflow-hidden rounded-[22px] border border-line bg-mist transition-all duration-500 hover:-translate-y-1 hover:border-violet-mid hover:shadow-lift target:border-violet target:ring-4 target:ring-violet-soft";
  if (p.caseStudy)
    return (
      <Link id={p.id} href={`/work/${p.caseStudy}`} className={cls}>
        {body}
      </Link>
    );
  return p.href ? (
    <a id={p.id} href={p.href} target="_blank" rel="noopener noreferrer" className={cls}>
      {body}
    </a>
  ) : (
    <article id={p.id} className={cls}>
      {body}
    </article>
  );
}

/** Selected-work card: the whole card opens the project when it has a link */
function SmallCard({ href, children }: { href?: string; children: React.ReactNode }) {
  const cls = "group block h-full overflow-hidden rounded-[20px] border border-line bg-mist";
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cls} transition-all duration-500 hover:-translate-y-1 hover:border-violet-mid hover:shadow-lift`}
    >
      {children}
    </a>
  ) : (
    <article className={cls}>{children}</article>
  );
}
