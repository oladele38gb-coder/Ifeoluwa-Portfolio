import Link from "next/link";
import { site } from "@/data/site";
import { LiveClock } from "./LiveClock";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-paper/80 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-5 py-4 sm:px-8 md:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="eyebrow !text-small font-semibold !text-ink transition-colors hover:!text-violet">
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
        </div>
      </div>
    </header>
  );
}
