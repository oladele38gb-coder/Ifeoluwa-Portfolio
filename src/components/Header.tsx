import Link from "next/link";
import { site } from "@/data/site";
import { LiveClock } from "./LiveClock";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-paper/80 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-5 py-4 sm:px-8 md:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="eyebrow !text-[12px] font-semibold !text-ink transition-colors hover:!text-violet">
          {site.name}
        </Link>

        <nav
          aria-label="Main"
          className="order-3 col-span-2 justify-self-center rounded-full border border-line bg-paper px-1.5 py-1 shadow-soft md:order-none md:col-span-1"
        >
          <NavLinks />
        </nav>

        <div className="eyebrow flex flex-col items-end gap-2.5 text-right">
          <span className="hidden sm:block">
            <LiveClock />
          </span>
          <a
            href={site.resume}
            download
            className="inline-flex items-center gap-1 font-semibold !text-ink underline decoration-line underline-offset-4 transition-colors hover:!text-violet hover:decoration-violet"
          >
            <svg viewBox="0 0 16 16" className="size-3" aria-hidden="true">
              <path d="M8 2v8m0 0L4.5 6.5M8 10l3.5-3.5M3 13h10" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Resume
          </a>
        </div>
      </div>
    </header>
  );
}
