"use client";
import { useMemo, useState } from "react";
import type { FilterOptions, Title } from "@/lib/types";
import { applyFilters, emptyFilters } from "@/lib/queries";
import type { Filters } from "@/lib/queries";
import TitleCard from "./TitleCard";
import { FilterIcon } from "./icons";

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { v: string; l: string }[] }) {
  return (
    <label className="block min-w-0">
      <span className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-white/40">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full cursor-pointer rounded-lg border bg-white/6 px-3 py-2.5 text-sm outline-none backdrop-blur transition focus:border-white/40 ${value ? "border-[var(--accent)] text-white" : "border-white/10 text-white/80"}`}
      >
        {options.map((o) => <option key={o.v} value={o.v} className="bg-neutral-900 text-white">{o.l}</option>)}
      </select>
    </label>
  );
}

export function FilterBar({ f, set, opts, count }: { f: Filters; set: (f: Filters) => void; opts: FilterOptions; count: number }) {
  const [open, setOpen] = useState(false);
  const upd = (k: keyof Filters) => (v: string) => set({ ...f, [k]: v } as Filters);
  const all = (l: string, list: string[]) => [{ v: "", l }, ...list.map((x) => ({ v: x, l: x }))];
  const active = ["year", "genre", "quality", "language", "status"].filter((k) => f[k as keyof Filters]).length;
  return (
    <div className="glass rounded-2xl p-3 sm:p-4">
      <div className="flex items-center justify-between gap-3">
        <button onClick={() => setOpen((o) => !o)} className="inline-flex items-center gap-2 text-sm font-semibold lg:pointer-events-none">
          <FilterIcon width={16} height={16} /> Filters {active > 0 && <span className="accent-bg rounded-full px-2 py-0.5 text-[10px]">{active}</span>}
        </button>
        <div className="flex items-center gap-3">
          <span className="text-xs text-white/50">{count} title{count === 1 ? "" : "s"}</span>
          {(active > 0 || f.sort !== "latest") && <button onClick={() => set({ ...emptyFilters, q: f.q })} className="text-xs font-semibold accent-text hover:underline">Reset</button>}
        </div>
      </div>
      <div className={`${open ? "grid" : "hidden"} mt-3 grid-cols-2 gap-2.5 sm:grid-cols-3 lg:!grid lg:grid-cols-6`}>
        <Select label="Year" value={f.year} onChange={upd("year")} options={all("All years", opts.years)} />
        <Select label="Genre" value={f.genre} onChange={upd("genre")} options={all("All genres", opts.genres)} />
        <Select label="Quality" value={f.quality} onChange={upd("quality")} options={all("Any quality", opts.qualities)} />
        <Select label="Dubbed language" value={f.language} onChange={upd("language")} options={all("Any language", opts.languages)} />
        <Select label="Status" value={f.status} onChange={upd("status")} options={all("Any status", opts.statuses)} />
        <Select label="Sort by" value={f.sort} onChange={upd("sort")} options={[{ v: "latest", l: "Latest" }, { v: "trending", l: "Trending" }, { v: "rating", l: "Rating" }]} />
      </div>
    </div>
  );
}

export const gridCls = "grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 min-[1700px]:grid-cols-8";

export function TitleGrid({ titles, empty = "No titles match your filters." }: { titles: Title[]; empty?: string }) {
  if (!titles.length) return <div className="glass rounded-2xl px-6 py-16 text-center text-white/55">{empty}</div>;
  return <div className={gridCls}>{titles.map((t, i) => <TitleCard key={t.id} t={t} index={i} />)}</div>;
}

export default function Catalog({ titles, opts, initialQ }: { titles: Title[]; opts: FilterOptions; initialQ?: string }) {
  const [f, setF] = useState<Filters>({ ...emptyFilters, q: initialQ });
  const list = useMemo(() => applyFilters(titles, f), [titles, f]);
  return (
    <div className="space-y-5">
      <FilterBar f={f} set={setF} opts={opts} count={list.length} />
      <TitleGrid titles={list} />
    </div>
  );
}
