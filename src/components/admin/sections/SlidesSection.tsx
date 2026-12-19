"use client";
import { useState } from "react";
import type { DB, Slide } from "@/lib/types";
import { move, remove, upsert } from "@/lib/store";
import { byOrder } from "@/lib/queries";
import { uid } from "@/lib/utils";
import { ArrowDown, ArrowUp, CopyIcon, EditIcon, TrashIcon } from "@/components/site/icons";
import { Btn, Card, ChipSelect, Empty, IconBtn, ImageInput, Modal, NumInput, PageHeader, SelectInput, TagInput, TextArea, TextInput, Toggle, act } from "../ui";
import { catOptions, catPath } from "../helpers";

export default function SlidesSection({ db }: { db: DB }) {
  const [filter, setFilter] = useState("all");
  const [draft, setDraft] = useState<Slide | null>(null);
  const targets = [{ v: "home", l: "🏠 Home page" }, ...catOptions(db)];
  const targetLabel = (t: string) => (t === "home" ? "Home page" : catPath(db.categories, t) || "—");

  const blank = (target: string): Slide => ({
    id: uid("s"), target, title: "", description: "", image: "", fit: "cover", heightVh: 0, tag: "Trending", rating: 8, duration: "", year: new Date().getFullYear(),
    quality: "HD", ageRating: "U/A 13+", genres: [], titleId: "", actionLabel: "Watch", actionUrl: "", active: true,
    order: db.slides.filter((s) => s.target === target).length ? Math.max(...db.slides.filter((s) => s.target === target).map((s) => s.order)) + 1 : 0,
  });
  const set = <K extends keyof Slide>(k: K, v: Slide[K]) => setDraft((d) => (d ? { ...d, [k]: v } : d));
  const fill = (titleId: string) => {
    const t = db.titles.find((x) => x.id === titleId);
    if (!t) return set("titleId", "");
    setDraft((d) => d && ({ ...d, titleId, title: t.title, description: t.description, image: t.banner, rating: t.rating, duration: t.episodes || t.duration, year: t.year, quality: t.quality.includes("4K") ? "4K" : "HD", ageRating: t.ageRating, genres: t.genres }));
  };

  const list = db.slides.filter((s) => filter === "all" || s.target === filter).sort((a, b) => a.target.localeCompare(b.target) || byOrder(a, b));
  const used = Array.from(new Set(db.slides.map((s) => s.target)));
  const save = async () => {
    if (!draft) return;
    if (!draft.title.trim()) return act(async () => { throw new Error("Title is required"); });
    if (!draft.image) return act(async () => { throw new Error("Please add a banner image (upload or URL)"); });
    if (await act(() => upsert("slides", draft), "Slide saved")) setDraft(null);
  };
  const ids = (target: string) => db.slides.filter((s) => s.target === target).sort(byOrder).map((s) => s.id);

  return (
    <>
      <PageHeader title="Hero Slideshow Manager" desc="Unlimited trending / upcoming slides for the Home page or any category. Slides auto-rotate every few seconds on the site.">
        <Btn variant="primary" onClick={() => setDraft(blank(filter !== "all" ? filter : "home"))}>+ Add slide</Btn>
      </PageHeader>
      <div className="mb-4 max-w-sm">
        <SelectInput label="Show slides for" value={filter} onChange={setFilter} options={[{ v: "all", l: `All (${db.slides.length})` }, ...used.map((t) => ({ v: t, l: targetLabel(t) }))]} />
      </div>
      {list.length === 0 ? <Empty>No slides yet. Click “Add slide”. Sections without slides auto-generate from trending titles.</Empty> : (
        <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
          {list.map((s) => {
            const grp = ids(s.target);
            return (
              <Card key={s.id} className="!p-3">
                <div className="flex gap-3">
                  <div className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-lg bg-black/40 sm:w-40">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.image} alt="" className="h-full w-full" style={{ objectFit: s.fit }} />
                    {!s.active && <span className="absolute inset-0 grid place-items-center bg-black/70 text-xs font-bold">HIDDEN</span>}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold">{s.title}</p>
                    <p className="truncate text-xs text-white/50">{targetLabel(s.target)}</p>
                    <p className="mt-1 text-xs text-white/40">{s.tag} · ★ {s.rating} · {s.year}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <IconBtn title="Move up" disabled={grp.indexOf(s.id) === 0} onClick={() => act(() => move("slides", grp, s.id, -1))}><ArrowUp width={16} height={16} /></IconBtn>
                  <IconBtn title="Move down" disabled={grp.indexOf(s.id) === grp.length - 1} onClick={() => act(() => move("slides", grp, s.id, 1))}><ArrowDown width={16} height={16} /></IconBtn>
                  <IconBtn title="Edit" onClick={() => setDraft(structuredClone(s))}><EditIcon width={16} height={16} /></IconBtn>
                  <IconBtn title="Duplicate" onClick={() => act(() => upsert("slides", { ...s, id: uid("s"), title: s.title + " (copy)", order: s.order + 0.5 }), "Slide duplicated")}><CopyIcon width={16} height={16} /></IconBtn>
                  <IconBtn title="Delete" danger onClick={() => confirm(`Delete slide “${s.title}”?`) && act(() => remove("slides", s.id), "Slide deleted")}><TrashIcon width={16} height={16} /></IconBtn>
                  <span className="ml-auto"><Toggle checked={s.active} onChange={(v) => act(() => upsert("slides", { ...s, active: v }))} label="Active" /></span>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal open={!!draft} onClose={() => setDraft(null)} wide title={draft && db.slides.some((s) => s.id === draft.id) ? "Edit slide" : "New slide"}
        footer={<><Btn onClick={() => setDraft(null)}>Cancel</Btn><Btn variant="primary" onClick={save}>Save slide</Btn></>}>
        {draft && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <SelectInput label="Show on" value={draft.target} onChange={(v) => set("target", v)} options={targets} />
              <SelectInput label="Auto-fill from existing title (optional)" value={draft.titleId} onChange={fill} options={[{ v: "", l: "— Custom slide (no linked title) —" }, ...db.titles.map((t) => ({ v: t.id, l: t.title }))]} />
              <TextInput label="Slide title" value={draft.title} onChange={(v) => set("title", v)} />
              <TextInput label="Tag / badge" value={draft.tag} onChange={(v) => set("tag", v)} hint="e.g. Trending, Upcoming, #1 Today" />
            </div>
            <TextArea label="Description / synopsis" value={draft.description} onChange={(v) => set("description", v)} rows={3} />
            <ImageInput label="Banner image (upload from computer or paste URL)" value={draft.image} onChange={(v) => set("image", v)} fit={draft.fit} onFit={(v) => set("fit", v)} />
            <NumInput label="Banner height override (% of screen, 0 = use global)" value={draft.heightVh} min={0} max={100} onChange={(v) => set("heightVh", v)} className="max-w-xs" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <NumInput label="Rating (IMDb)" value={draft.rating} min={0} max={10} step={0.1} onChange={(v) => set("rating", v)} />
              <TextInput label="Duration / Episodes" value={draft.duration} onChange={(v) => set("duration", v)} />
              <NumInput label="Release year" value={draft.year} onChange={(v) => set("year", v)} />
              <SelectInput label="Quality badge" value={draft.quality} onChange={(v) => set("quality", v)} options={["", "HD", "4K", "SD", "FHD"].map((q) => ({ v: q, l: q || "None" }))} />
              <SelectInput label="Age rating" value={draft.ageRating} onChange={(v) => set("ageRating", v)} options={[...new Set(["", ...db.filters.ageRatings, draft.ageRating])].map((q) => ({ v: q, l: q || "None" }))} />
              <TextInput label="Primary button label" value={draft.actionLabel} onChange={(v) => set("actionLabel", v)} hint="e.g. Watch, Open Guide" />
              <TextInput label="Button URL (if no linked title)" value={draft.actionUrl} onChange={(v) => set("actionUrl", v)} className="sm:col-span-2" placeholder="https://… or /c/movies" />
            </div>
            <TagInput label="Genre tags" value={draft.genres} onChange={(v) => set("genres", v)} suggestions={db.filters.genres} />
            <ChipSelect label="Quick genre picks" options={db.filters.genres.slice(0, 10)} value={draft.genres} onChange={(v) => set("genres", v)} />
            <Toggle checked={draft.active} onChange={(v) => set("active", v)} label="Active (visible on site)" />
          </div>
        )}
      </Modal>
    </>
  );
}
