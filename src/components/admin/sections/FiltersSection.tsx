"use client";
import { useState } from "react";
import type { DB, FilterOptions } from "@/lib/types";
import { commit } from "@/lib/store";
import { PlusIcon, TrashIcon } from "@/components/site/icons";
import { Btn, Card, IconBtn, PageHeader, act, inputCls } from "../ui";

const GROUPS: { key: keyof FilterOptions; label: string; hint: string }[] = [
  { key: "years", label: "Years", hint: "Shown in the Year filter" },
  { key: "genres", label: "Genres", hint: "Genre filter + title genre suggestions" },
  { key: "qualities", label: "Quality", hint: "480p, 720p, 1080p, 4K…" },
  { key: "languages", label: "Dubbed languages", hint: "Hindi, Urdu, Punjabi, English, Dual Audio…" },
  { key: "statuses", label: "Status", hint: "Released, Ongoing, Upcoming" },
  { key: "ageRatings", label: "Age ratings", hint: "Used in title & slide forms" },
];

function OptionList({ db, k, label, hint }: { db: DB; k: keyof FilterOptions; label: string; hint: string }) {
  const [txt, setTxt] = useState("");
  const list = db.filters[k];
  const save = (next: string[]) => act(() => commit((d) => ({ ...d, filters: { ...d.filters, [k]: next } })));
  const add = () => {
    const v = txt.trim();
    if (!v) return;
    if (list.includes(v)) return act(async () => { throw new Error(`“${v}” already exists`); });
    save([...list, v]);
    setTxt("");
  };
  return (
    <Card title={`${label} (${list.length})`}>
      <p className="-mt-2 mb-3 text-xs text-white/40">{hint}</p>
      <div className="max-h-72 space-y-1.5 overflow-y-auto pr-1">
        {list.map((o, i) => (
          <div key={o + i} className="flex items-center gap-2">
            <input
              defaultValue={o}
              onBlur={(e) => { const v = e.target.value.trim(); if (v && v !== o) save(list.map((x, j) => (j === i ? v : x))); else e.target.value = o; }}
              className={`${inputCls} !py-2`}
              aria-label={`${label} option`}
            />
            <IconBtn title="Delete" danger onClick={() => save(list.filter((_, j) => j !== i))}><TrashIcon width={15} height={15} /></IconBtn>
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <input value={txt} onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} placeholder={`Add ${label.toLowerCase()} option…`} className={inputCls} />
        <Btn variant="soft" onClick={add}><PlusIcon width={15} height={15} /> Add</Btn>
      </div>
    </Card>
  );
}

export default function FiltersSection({ db }: { db: DB }) {
  return (
    <>
      <PageHeader title="Filter Options" desc="Edit the options visitors see in the filter bar. Renaming an option here does not rename it on existing titles — edit those titles too." />
      <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {GROUPS.map((g) => <OptionList key={g.key} db={db} k={g.key} label={g.label} hint={g.hint} />)}
      </div>
    </>
  );
}
