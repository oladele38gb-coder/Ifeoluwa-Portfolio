import Image from "next/image";
import Link from "next/link";
import { bestWork, caseStudies, moreWork, selectedWork } from "@/data/projects";
import { reviews } from "@/data/reviews";
import { site, whatsappLink } from "@/data/site";
import { getAllPosts } from "@/lib/blog";
import { tools } from "@/data/tools";
import { WorkRing } from "@/components/WorkRing";
import { ToolsOrbit } from "@/components/ToolsOrbit";
import { Reveal } from "@/components/Reveal";
import { BlogCard } from "@/components/BlogCard";
import { WhatsAppIcon } from "@/components/WhatsAppButton";

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative pt-14 sm:pt-20">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <Reveal y={12}>
            <div className="relative mx-auto h-[171px] w-[130px] sm:h-[210px] sm:w-[160px]">
              <div className="size-full overflow-hidden rounded-full bg-mist shadow-soft">
                <Image
                  src="/img/ife-office.jpg"
                  alt={`Portrait of ${site.name}`}
                  width={320}
                  height={420}
                  loading="eager"
                  className="size-full object-cover object-[50%_12%]"
                />
              </div>
              {site.available && (
                <span
                  className="absolute right-0.5 top-5 flex size-[18px] sm:right-1 sm:top-6"
                  title="Available for work"
                >
                  <span className="live-ping absolute inline-flex size-full rounded-full bg-live" />
                  <span className="relative inline-flex size-[18px] rounded-full border-[3px] border-paper bg-live" />
                </span>
              )}
            </div>
            <p className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-ink-2 sm:text-[13px]">
              <span>Product designer &amp; developer</span>
              {["UI/UX", "WordPress", "SEO"].map((s) => (
                <span key={s} className="flex items-center gap-3">
                  <span aria-hidden className="size-1 rounded-full bg-violet" />
                  {s}
                </span>
              ))}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="display mt-6 text-[clamp(2.1rem,8.4vw,5.75rem)] font-medium">
              Designed to be used,
              <br />
              <span className="serif-i text-[1.1em]">
                built to be found<span className="text-violet">.</span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted">
              I&apos;m Ife. I design digital products people understand at first
              glance, then build them and get them found on Google.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/work"
                className="rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-violet hover:shadow-lift"
              >
                See my work
              </Link>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-medium transition-colors hover:border-violet hover:text-violet"
              >
                <WhatsAppIcon className="size-4" /> Say hello
              </a>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 sm:mt-16">
          <WorkRing items={bestWork} />
          <div className="mt-4 text-center">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-5 py-2.5 text-sm font-medium shadow-soft transition-colors hover:border-violet hover:text-violet"
            >
              See all projects <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── Proof in numbers ───────── */}
      <section aria-label="At a glance" className="mx-auto mt-20 max-w-6xl px-5 sm:mt-24 sm:px-8">
        <Reveal>
          <dl className="grid grid-cols-2 border-y border-line md:grid-cols-4">
            {[
              { value: "7", unit: "yrs", label: "Designing and building on WordPress" },
              { value: "5", unit: "yrs", label: "Designing product UI in Figma" },
              { value: "₦100M+", unit: "/mo", label: "Lending through Digiit, a product I designed" },
              {
                value: String(caseStudies.length + selectedWork.length + moreWork.length),
                unit: "",
                label: "Products and sites designed or built",
              },
            ].map((s, i) => (
              <div
                key={s.label}
                className={`px-1 py-7 sm:px-6 sm:py-9 ${i % 2 ? "border-l border-line pl-5" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""} ${i === 2 ? "md:border-l md:pl-6" : ""}`}
              >
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="display block text-4xl font-medium sm:text-5xl">
                    {s.value}
                    {s.unit && <span className="serif-i ml-1 text-[0.6em] text-violet">{s.unit}</span>}
                  </span>
                  <span className="mt-2 block max-w-[16rem] text-sm leading-snug text-muted">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* ───────── Tools orbit ───────── */}
      <section id="tools" className="relative mt-24 overflow-x-clip sm:mt-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">My toolkit · {tools.length} tools</p>
            <h2 className="display mt-4 text-4xl font-medium sm:text-6xl">
              The tools I <span className="serif-i">work</span> with.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-muted">
              Seven years in WordPress, five in Figma, and a growing stack of AI builders. My daily drivers orbit closest.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-2 sm:mt-4">
            <ToolsOrbit />
          </Reveal>
        </div>
      </section>

      {/* ───────── Generalist strip ───────── */}
      <section className="mx-auto mt-28 max-w-6xl px-5 sm:mt-36 sm:px-8">
        <Reveal className="grid items-center gap-10 rounded-[28px] border border-line bg-violet-soft p-8 sm:p-14 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow">
              My generalist&apos;s confession
            </p>
            <p className="display mt-5 text-3xl font-medium sm:text-5xl">
              Most designers pick a lane.{" "}
              <span className="serif-i text-violet">
                I built a highway.
              </span>
            </p>
            <p className="mt-6 max-w-lg text-ink-2">
              UI/UX, WordPress, SEO writing and vibe coding, bolted together
              into one growth engine. I design marketing into each product, so
              it looks great, is easy to use, and sells.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-block rounded-full bg-ink px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-violet"
            >
              More about me →
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-3">
            {[
              ["01", "UI/UX & Product Design"],
              ["02", "AI Design & Development"],
              ["03", "WordPress Web Design"],
              ["04", "SEO Content Writing"],
            ].map(([n, label]) => (
              <li
                key={n}
                className="rounded-2xl border border-violet-mid/60 bg-paper p-5 shadow-soft transition-colors hover:border-violet"
              >
                <span className="font-mono text-xs text-violet">{n}</span>
                <p className="mt-6 font-medium leading-snug">{label}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* ───────── Reviews ───────── */}
      <section className="mx-auto mt-28 max-w-6xl px-5 sm:mt-36 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Kind words</p>
          <h2 className="display mt-4 text-4xl font-medium sm:text-6xl">
            What clients <span className="serif-i">say.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {reviews.map((r, i) => (
            <Reveal
              key={i}
              delay={(i % 2) * 0.08}
              className={i % 2 === 1 ? "md:translate-y-10" : ""}
            >
              <figure className="relative h-full rounded-[22px] border border-line bg-paper p-7 shadow-soft sm:p-9">
                <svg
                  viewBox="0 0 32 24"
                  className="h-6 w-8 text-violet"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M0 24V14.4C0 6.4 4.3 1.6 12.8 0l1.4 3.2C9.7 4.5 7.5 7.1 7.2 11H13v13H0Zm18.4 0V14.4C18.4 6.4 22.7 1.6 31.2 0l1.4 3.2c-4.5 1.3-6.7 3.9-7 7.8h5.8v13H18.4Z"
                  />
                </svg>
                <blockquote className="mt-5 text-lg leading-relaxed text-ink-2">
                  {r.quote}
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-violet-soft font-mono text-xs text-violet">
                    {r.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-medium">{r.name}</span>
                    <span className="block text-sm text-muted">{r.title}</span>
                  </span>
                </figcaption>
                {r.placeholder && (
                  <span className="absolute right-5 top-5 rounded-full border border-dashed border-violet-mid px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-violet">
                    Sample
                  </span>
                )}
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── Blog ───────── */}
      <section className="mx-auto mt-36 max-w-6xl px-5 sm:mt-44 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Notes &amp; writing</p>
            <h2 className="display mt-4 text-4xl font-medium sm:text-6xl">
              From the <span className="serif-i">blog.</span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="rounded-full border border-line bg-paper px-4 py-2 text-xs font-medium shadow-soft transition-colors hover:border-violet hover:text-violet"
          >
            All articles →
          </Link>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <BlogCard post={p} index={i} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
