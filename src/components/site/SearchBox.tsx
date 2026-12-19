"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { DB } from "@/lib/types";
import { applyFilters, emptyFilters, categoryName } from "@/lib/queries";
import { CloseIcon, SearchIcon } from "./icons";
import Img from "./Img";

export default function SearchBox({ db }: { db: DB }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false); // mobile expanded
  const [focus, setFocus] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const results = useMemo(() => (q.trim().length < 1 ? [] : applyFilters(db.titles, { ...emptyFilters, q, sort: "trending" }).slice(0, 7)), [db.titles, q]);

  useEffect(() => {
    const h = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) { setFocus(false); setOpen(false); } };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const submit = () => {
    if (!q.trim()) return;
    setFocus(false); setOpen(false);
    router.push(`/search?q=${encodeURIComponent(q.trim())}`);
  };
  const reset = () => { setQ(""); setFocus(false); setOpen(false); };

  return (
    <div ref={wrap} className={open ? "absolute inset-x-0 top-0 z-50 flex h-14 items-center bg-[#0b0b10] px-4 sm:h-16 md:static md:z-auto md:h-auto md:bg-transparent md:p-0" : "relative"}>
      <button
        onClick={() => { setOpen(true); setTimeout(() => input.current?.focus(), 30); }}
        aria-label="Search"
        className={`glass grid h-10 w-10 place-items-center rounded-full md:hidden ${open ? "hidden" : ""}`}
      >
        <SearchIcon />
      </button>
      <form
        onSubmit={(e) => { e.preventDefault(); submit(); }}
        className={`${open ? "flex" : "hidden"} w-full items-center gap-2 rounded-full border border-white/10 bg-white/8 px-3.5 py-2 backdrop-blur transition focus-within:border-white/30 focus-within:bg-white/12 md:flex md:w-60 lg:w-72 xl:w-80`}
        role="search"
      >
        <SearchIcon className="shrink-0 text-white/60" width={17} height={17} />
        <input
          ref={input}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setFocus(true)}
          placeholder="Search titles, cast, genres…"
          className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/40"
          aria-label="Search titles"
        />
        {(q || open) && (
          <button type="button" onClick={reset} aria-label="Clear" className="text-white/60 hover:text-white">
            <CloseIcon width={16} height={16} />
          </button>
        )}
      </form>
      {focus && q.trim() && (
        <div className="glass-dark absolute left-0 right-0 top-full mt-2 max-h-[70vh] overflow-y-auto rounded-2xl border border-white/10 p-2 shadow-2xl md:left-auto md:right-0 md:w-[26rem]" style={open ? { top: "calc(100% - 0.25rem)", left: "1rem", right: "1rem" } : undefined}>
          {results.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-white/50">No results for “{q}”</p>
          ) : (
            <>
              {results.map((t) => (
                <Link key={t.id} href={`/title/${t.id}`} onClick={reset} className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-white/10">
                  <div className="h-16 w-11 shrink-0 overflow-hidden rounded-md bg-white/5"><Img src={t.poster} alt="" fit={t.posterFit} /></div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{t.title}</p>
                    <p className="truncate text-xs text-white/55">{t.year} · {categoryName(db, t.sub || t.category)} · ★ {t.rating.toFixed(1)}</p>
                  </div>
                </Link>
              ))}
              <button onClick={submit} className="mt-1 w-full rounded-xl py-2.5 text-center text-xs font-semibold accent-text hover:bg-white/5">See all results →</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
