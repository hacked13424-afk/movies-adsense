"use client";
import { useRef } from "react";
import type { DB } from "@/lib/types";
import { dataService } from "@/lib/services/dataService";
import { replaceDB, resetDB } from "@/lib/store";
import { downloadFile } from "@/lib/utils";
import { Btn, Card, PageHeader, act } from "../ui";
import { toast } from "@/components/Toast";

export default function Dashboard({ db, go }: { db: DB; go: (s: string) => void }) {
  const file = useRef<HTMLInputElement>(null);
  const size = Math.round(JSON.stringify(db).length / 1024);
  const stats = [
    { label: "Total Titles", v: db.titles.length, to: "titles", c: "#e50914" },
    { label: "Main Categories", v: db.categories.filter((c) => !c.parentId).length, to: "categories", c: "#3b82f6" },
    { label: "Sub-Categories", v: db.categories.filter((c) => c.parentId).length, to: "categories", c: "#a855f7" },
    { label: "Hero Slides", v: db.slides.length, to: "slides", c: "#f59e0b" },
    { label: "Custom Pages", v: db.pages.length, to: "pages", c: "#10b981" },
  ];
  const exportJson = () => {
    downloadFile(`${db.settings.siteName.toLowerCase().replace(/\s+/g, "-")}-backup-${new Date().toISOString().slice(0, 10)}.json`, dataService.exportJSON(db));
    toast("Backup downloaded");
  };
  const importJson = async (f?: File) => {
    if (!f) return;
    const ok = await act(async () => {
      const data = dataService.importJSON(await f.text());
      if (!confirm("Importing replaces ALL current data. Continue?")) throw new Error("Import cancelled");
      await replaceDB(data);
    }, "Backup imported");
    return ok;
  };
  const top = [...db.titles].sort((a, b) => b.views - a.views).slice(0, 5);
  return (
    <>
      <PageHeader title="Dashboard" desc="Overview of everything on your site. All data lives in your browser (localStorage) — export a JSON backup regularly.">
        <Btn variant="primary" onClick={exportJson}>⬇ Export JSON</Btn>
        <Btn onClick={() => file.current?.click()}>⬆ Import JSON</Btn>
        <input ref={file} type="file" accept="application/json,.json" hidden onChange={(e) => { importJson(e.target.files?.[0]); e.target.value = ""; }} />
      </PageHeader>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-5">
        {stats.map((s) => (
          <button key={s.label} onClick={() => go(s.to)} className="group rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-left transition hover:-translate-y-0.5 hover:bg-white/[0.08] sm:p-5">
            <span className="block h-1 w-10 rounded-full" style={{ background: s.c }} />
            <p className="mt-3 text-3xl font-black sm:text-4xl">{s.v}</p>
            <p className="mt-1 text-xs font-medium text-white/55 sm:text-sm">{s.label}</p>
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card title="Most viewed titles">
          <ul className="divide-y divide-white/8">
            {top.map((t) => (
              <li key={t.id} className="flex items-center gap-3 py-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.poster} alt="" className="h-14 w-10 shrink-0 rounded object-cover" />
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{t.title}</p><p className="text-xs text-white/45">{t.year} · ★ {t.rating}</p></div>
                <span className="text-xs text-white/50">{t.views.toLocaleString()} views</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Storage & backup">
          <p className="text-sm text-white/65">Database size: <b>{size} KB</b> of ~5,000 KB browser limit.</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#e50914]" style={{ width: `${Math.min(100, (size / 5000) * 100)}%` }} /></div>
          <p className="mt-3 text-xs leading-relaxed text-white/45">Uploaded images are compressed automatically. For large videos, host them externally and paste the URL. Use Export JSON before clearing browser data or moving to another device.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Btn variant="danger" onClick={() => { if (confirm("Reset EVERYTHING to the demo data? This cannot be undone.")) act(resetDB, "Reset to demo data"); }}>Reset to demo data</Btn>
          </div>
        </Card>
      </div>
    </>
  );
}
