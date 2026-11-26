import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site, whatsappLink } from "@/data/site";
import { tools } from "@/data/tools";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "About",
  description: "Ifeoluwa Ajetomobi is a Lagos-based product designer and builder working across UI/UX, WordPress, SEO writing and AI-assisted development.",
};

// DRAFT COPY: written from Ife's existing site. Review and edit before launch.
const timeline = [
  {
    years: "2024 – Now",
    role: "Lead Product Designer",
    org: "FUNDiT Finance",
    text: "First product designer at the company. Designed the Digiit and Public Sector loan platforms; monthly lending grew from ₦20M to ₦100M+. Now building a design system for all of FUNDiT's products.",
  },
  {
    years: "2024 – Now",
    role: "Founder & Builder",
    org: "Independent products",
    text: "Designed and shipped BuildStudio NG, an API directory with 2.6K+ monthly users, and Sidebar Notepads, a Chrome extension rated 4.8/5 — built with AI coding tools.",
  },
  {
    years: "7+ years",
    role: "Freelance Designer & Developer",
    org: "Clients in Nigeria, the UK and the USA",
    text: "WordPress and Next.js sites, SEO content and product design for startups, clinics, schools, churches and non-profits.",
  },
];

const principles = [
  ["Start with the question", "Every screen should answer what the user came to ask, in their words, before anything else."],
  ["Design for search from day one", "SEO isn't a plugin you install at the end. It shapes which pages exist and what they say."],
  ["Ship, then improve", "I'd rather put a clear version in front of real users this week than a perfect one next quarter."],
  ["Keep stakeholders close", "I refine through feedback, working closely with founders, engineers and ops teams."],
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      {/* Intro */}
      <section className="grid items-center gap-12 pt-16 sm:pt-24 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <Reveal>
          <p className="eyebrow">About me</p>
          <h1 className="display mt-5 text-5xl font-medium sm:text-7xl">
            Hi, I&apos;m Ife. <span className="serif-i">Designer, builder, writer.</span>
          </h1>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
            <p>
              I&apos;m Ifeoluwa Ajetomobi, a product designer based in {site.location.label.replace(", NG", ", Nigeria")}. I help startups make
              their digital products less confusing and more beautiful, and I make sure people can find them on Google.
            </p>
            <p>
              Most designers pick a lane. I built a highway: UI/UX design, WordPress design, SEO content writing and vibe coding, bolted
              together into a growth engine every company needs. I design marketing into each product, blending a beautiful interface with
              a good experience, so it looks great, is easy to use, and sells.
            </p>
            <p>
              Working closely with stakeholders and teams, and refining through feedback, I help bring new ideas to life or redesign
              existing ones to hit business goals.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-violet hover:shadow-lift"
            >
              <WhatsAppIcon className="size-4" /> Work with me
            </a>
            <a
              href={site.resume}
              download
              className="rounded-full border border-line px-6 py-3.5 text-sm font-medium transition-colors hover:border-violet hover:text-violet"
            >
              Download resume
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="relative">
          <div className="absolute -inset-4 -z-10 rounded-[36px] bg-[radial-gradient(80%_80%_at_70%_20%,var(--color-violet-soft),transparent_70%)]" />
          <div className="relative overflow-hidden rounded-[28px] bg-mist">
            <Image
              src="/img/ife-about.jpg"
              alt={`Black and white portrait of ${site.name}`}
              width={896}
              height={1200}
              priority
              sizes="(max-width: 768px) 92vw, 460px"
              className="w-full grayscale"
            />
          </div>
          <div className="absolute -bottom-5 left-5 flex items-center gap-2.5 rounded-full border border-line bg-paper px-4 py-2.5 shadow-lift">
            <span className="relative flex size-2">
              <span className="live-ping absolute inline-flex size-full rounded-full bg-live" />
              <span className="relative inline-flex size-2 rounded-full bg-live" />
            </span>
            <span className="text-sm font-medium">Available for new projects</span>
          </div>
        </Reveal>
      </section>

      {/* Numbers */}
      <Reveal className="mt-28">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-line bg-line md:grid-cols-4">
          {[
            ["7+", "Years in WordPress"],
            ["5+", "Years in Figma"],
            ["30+", "Products & sites shipped"],
            ["₦100M+", "Monthly lending on a product I designed"],
          ].map(([v, l]) => (
            <div key={l} className="flex flex-col bg-paper p-6 sm:p-8">
              <dt className="order-2 mt-2 text-sm text-muted">{l}</dt>
              <dd className="order-1 text-3xl font-medium tracking-tight sm:text-4xl">{v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      {/* Services */}
      <section className="mt-28 grid gap-10 md:grid-cols-[220px_1fr]">
        <Reveal>
          <p className="eyebrow pt-2">What I do</p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["UI/UX & Product Design", "Dashboards, web apps and mobile apps, from research and flows to a polished, tested UI and design system."],
            ["AI Design & Development", "I design and ship working products with AI coding tools: directories, extensions, SaaS MVPs."],
            ["WordPress & Next.js Websites", "Fast, accessible marketing sites, e-commerce with WooCommerce, and landing pages that convert."],
            ["SEO Content Writing", "Keyword research with Ahrefs, programmatic SEO pages, and copy that ranks and reads well."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={(i % 2) * 0.06}>
              <div className="h-full rounded-[20px] border border-line p-6 transition-colors hover:border-violet-mid hover:bg-violet-soft/40">
                <span className="font-mono text-xs text-violet">0{i + 1}</span>
                <h3 className="mt-6 text-lg font-medium">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="mt-28 grid gap-10 md:grid-cols-[220px_1fr]">
        <Reveal>
          <p className="eyebrow pt-2">Experience</p>
        </Reveal>
        <ol className="relative space-y-10 border-l border-line pl-8">
          {timeline.map((t, i) => (
            <Reveal as="li" key={t.role + t.org} delay={i * 0.05} className="relative">
              <span className="absolute -left-[37px] top-1.5 size-2.5 rounded-full bg-violet ring-4 ring-paper" />
              <p className="font-mono text-xs text-muted">{t.years}</p>
              <h3 className="mt-1 text-lg font-medium">
                {t.role} <span className="font-normal text-muted">· {t.org}</span>
              </h3>
              <p className="mt-2 max-w-2xl leading-relaxed text-muted">{t.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Principles */}
      <section className="mt-28 grid gap-10 md:grid-cols-[220px_1fr]">
        <Reveal>
          <p className="eyebrow pt-2">How I work</p>
        </Reveal>
        <ul className="divide-y divide-line border-y border-line">
          {principles.map(([t, d]) => (
            <Reveal as="li" key={t} className="grid gap-2 py-6 sm:grid-cols-[1fr_1.4fr] sm:gap-8">
              <p className="serif-i text-2xl">{t}</p>
              <p className="leading-relaxed text-muted">{d}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Toolkit */}
      <section className="mt-28 grid gap-10 md:grid-cols-[220px_1fr]">
        <Reveal>
          <p className="eyebrow pt-2">Toolkit</p>
        </Reveal>
        <Reveal>
          <ul className="flex flex-wrap gap-2.5">
            {tools.map((t) => (
              <li key={t.name} className="flex items-center gap-2.5 rounded-full border border-line bg-paper py-1.5 pl-1.5 pr-4 shadow-soft">
                <span className="relative size-7 overflow-hidden rounded-full bg-mist">
                  <Image src={t.logo} alt="" fill sizes="28px" unoptimized={t.logo.endsWith(".svg")} className="object-contain p-1" />
                </span>
                <span className="text-sm">{t.name}</span>
              </li>
            ))}
          </ul>
          <Link href="/#work" className="mt-8 inline-block text-sm font-medium underline underline-offset-4 hover:text-violet">
            See the work these tools made →
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
