"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { DB } from "@/lib/types";
import { byOrder, drawerCategories } from "@/lib/queries";
import Logo from "./Logo";
import { BookmarkIcon, ChevronDown, CloseIcon, HomeIcon } from "./icons";

export default function Drawer({ db, open, onClose, trail }: { db: DB; open: boolean; onClose: () => void; trail: string[] }) {
  const [expanded, setExpanded] = useState<string[]>([]);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", esc); };
  }, [open, onClose]);

  const cats = drawerCategories(db);
  const pages = db.pages.filter((p) => p.showInDrawer).sort(byOrder);
  const toggle = (id: string) => setExpanded((e) => (e.includes(id) ? e.filter((x) => x !== id) : [...e, id]));
  const item = "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white";

  return (
    <>
      <div onClick={onClose} className={`fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden />
      <aside
        className={`glass-dark fixed right-0 top-0 z-50 flex h-dvh w-[min(88vw,22rem)] flex-col border-l border-white/10 shadow-2xl transition-transform duration-300 ease-out ${open ? "translate-x-0" : "translate-x-full"}`}
        aria-label="Menu"
        aria-hidden={!open}
      >
        <div className="flex h-16 shrink-0 items-center justify-between px-4">
          <Logo settings={db.settings} />
          <button onClick={onClose} aria-label="Close menu" className="glass grid h-10 w-10 place-items-center rounded-full"><CloseIcon /></button>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-3 pb-6">
          <Link href="/" className={item}><HomeIcon width={18} height={18} /> Home</Link>
          <Link href="/watchlist" className={item}><BookmarkIcon width={18} height={18} /> My List</Link>

          <p className="mt-5 px-3 text-[11px] font-bold uppercase tracking-widest text-white/35">Browse</p>
          {cats.map((c) => {
            const subs = db.categories.filter((s) => s.parentId === c.id).sort(byOrder);
            const isOpen = expanded.includes(c.id) || trail.includes(c.id);
            return (
              <div key={c.id}>
                <div className="flex items-center">
                  <Link href={`/c/${c.slug}`} className={`${item} flex-1 ${trail[0] === c.id ? "!text-white" : ""}`}>
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.accentColor, boxShadow: `0 0 10px ${c.accentColor}` }} />
                    {c.name}
                  </Link>
                  {subs.length > 0 && (
                    <button onClick={() => toggle(c.id)} aria-label={`Toggle ${c.name}`} className="grid h-9 w-9 place-items-center rounded-lg text-white/60 hover:bg-white/10">
                      <ChevronDown className={`transition-transform ${isOpen ? "rotate-180" : ""}`} width={16} height={16} />
                    </button>
                  )}
                </div>
                {isOpen && subs.length > 0 && (
                  <div className="ml-6 border-l border-white/10 pl-2">
                    {subs.map((s) => (
                      <Link key={s.id} href={`/c/${s.slug}`} className={`block rounded-lg px-3 py-2 text-[13px] transition hover:bg-white/10 ${trail.includes(s.id) ? "font-semibold text-white" : "text-white/65"}`}>
                        {s.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {pages.length > 0 && (
            <>
              <p className="mt-5 px-3 text-[11px] font-bold uppercase tracking-widest text-white/35">More</p>
              {pages.map((p) => (
                <Link key={p.id} href={`/p/${p.slug}`} className={item}>{p.title}</Link>
              ))}
            </>
          )}
        </div>
        <div className="shrink-0 border-t border-white/10 px-5 py-4 text-xs text-white/45">
          {db.settings.contactEmail && <p className="truncate">{db.settings.contactEmail}</p>}
          <p className="mt-1">{db.settings.tagline}</p>
        </div>
      </aside>
    </>
  );
}
