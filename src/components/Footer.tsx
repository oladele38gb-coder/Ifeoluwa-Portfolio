import Link from "next/link";
import { nav, site, whatsappLink } from "@/data/site";
import { WhatsAppIcon } from "./WhatsAppButton";
import { Reveal } from "./Reveal";

export function Footer() {
  return (
    <footer id="contact" className="mt-32 scroll-mt-24 border-t border-line bg-mist">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8 sm:pt-28">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow inline-flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="live-ping absolute inline-flex size-full rounded-full bg-live" />
              <span className="relative inline-flex size-2 rounded-full bg-live" />
            </span>
            Available for work
          </p>
          <h2 className="display mt-6 text-display font-medium">
            Have a project <span className="serif-i">to design?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-body text-muted">
            Looking for a fast, reliable UI/UX designer, AI design-developer, WordPress web designer or SEO content
            writer? Let&apos;s bring your idea to life.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-small font-medium text-white transition-all hover:bg-violet hover:shadow-lift"
            >
              <WhatsAppIcon className="size-4" /> Let&apos;s talk on WhatsApp
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-violet bg-paper px-6 py-3.5 text-small font-medium transition-colors hover:bg-violet hover:text-white"
            >
              {site.email}
            </a>
          </div>
        </Reveal>

        <div className="mt-24 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="eyebrow">© 2026 {site.name} · Designed &amp; built by Ife</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.slice(0, 3).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="eyebrow hover:!text-violet">
                  {n.label}
                </Link>
              </li>
            ))}
            {site.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="eyebrow hover:!text-violet">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
