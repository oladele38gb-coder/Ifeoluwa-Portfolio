"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/data/site";

export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-0.5">
      {nav.map((item) => {
        const current = !item.href.includes("#") && (pathname === item.href || pathname.startsWith(`${item.href}/`));
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={`block rounded-full px-3.5 py-2 font-mono text-[12px] font-semibold uppercase tracking-[0.1em] transition-colors sm:px-4 ${
                current ? "bg-ink text-white" : "text-ink hover:bg-violet-soft hover:text-violet"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
