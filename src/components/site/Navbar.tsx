"use client";
import Link from "next/link";
import type { DB } from "@/lib/types";
import { navbarCategories } from "@/lib/queries";
import Logo from "./Logo";
import SearchBox from "./SearchBox";
import { MenuIcon } from "./icons";

export default function Navbar({ db, trail, onMenu }: { db: DB; trail: string[]; onMenu: () => void }) {
  const links = navbarCategories(db);
  const linkCls = (active: boolean) =>
    `relative whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors ${active ? "text-white" : "text-white/65 hover:text-white"}`;
  return (
    <header className="glass-dark sticky top-0 z-40 border-b border-white/5">
      <div className="page-pad flex h-14 items-center gap-3 sm:h-16 sm:gap-5">
        <Logo settings={db.settings} />
        <nav className="no-scrollbar ml-2 hidden min-w-0 flex-1 items-center gap-0.5 overflow-x-auto xl:flex" aria-label="Primary">
          {links.map((c) => {
            const active = trail.includes(c.id);
            return (
              <Link key={c.id} href={`/c/${c.slug}`} className={linkCls(active)}>
                {c.name}
                <span className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded accent-bg transition-opacity ${active ? "opacity-100" : "opacity-0"}`} />
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2 xl:ml-0">
          <SearchBox db={db} />
          <button onClick={onMenu} aria-label="Open menu" className="glass grid h-10 w-10 place-items-center rounded-full transition hover:bg-white/15">
            <MenuIcon />
          </button>
        </div>
      </div>
      {/* compact scrollable chip strip for phones / tablets / small laptops */}
      <nav className="no-scrollbar flex gap-1.5 overflow-x-auto px-4 pb-2.5 md:px-8 xl:hidden" aria-label="Primary mobile">
        {links.map((c) => {
          const active = trail.includes(c.id);
          return (
            <Link
              key={c.id}
              href={`/c/${c.slug}`}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${active ? "accent-bg border-transparent text-white" : "border-white/10 bg-white/5 text-white/75 hover:bg-white/10"}`}
            >
              {c.name}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
