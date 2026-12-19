"use client";
import { useMemo, useState } from "react";
import type { DB, Title } from "@/lib/types";
import { remove, upsert } from "@/lib/store";
import { descendantIds } from "@/lib/queries";
import { uid, uniqueSlug } from "@/lib/utils";
import { CopyIcon, EditIcon, TrashIcon } from "@/components/site/icons";
import { Btn, Card, ChipSelect, Empty, FitControl, GalleryEditor, IconBtn, ImageInput, LinksEditor, Modal, NumInput, PageHeader, SelectInput, TagInput, TextArea, TextInput, Toggle, act, inputCls } from "../ui";
import { catOptions, catPath } from "../helpers";

export default function TitlesSection({ db }: { db: DB }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [limit, setLimit] = useState(20);
  const [draft, setDraft] = useState<Title | null>(null);

  const mains = db.categories.filter((c) => !c.parentId);
  const blank = (): Title => ({
    id: "", title: "", category: mains[0]?.id ?? "", sub: "", genres: [], year: new Date().getFullYear(), quality: ["720p", "1080p"], languages: [], language: "English",
    status: "Released", rating: 7, duration: "", episodes: "", releaseDate: new Date().toISOString().slice(0, 10), ageRating: "U/A 13+", description: "", cast: [], director: "",
    poster: "", banner: "", gallery: [], videos: [], links: [], trending: false, views: 0, posterFit: "cover", createdAt: new Date().toISOString(),
  });
  const set = <K extends keyof Title>(k: K, v: Title[K]) => setDraft((d) => (d ? { ...d, [k]: v } : d));
  const isNew = draft ? !db.titles.some((t) => t.id === draft.id) : false;

  const list = useMemo(() => {
    const ids = cat ? descendantIds(db, cat) : null;
    const s = q.trim().toLowerCase();
    return db.titles
      .filter((t) => (!ids || ids.has(t.category) || ids.has(t.sub)) && (!s || t.title.toLowerCase().includes(s)))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [db, q, cat]);

  const subOptions = draft ? catOptions(db).filter((o) => descendantIds(db, draft.category).has(o.v) && o.v !== draft.category) : [];
  const save = async () => {
    if (!draft) return;
    if (!draft.title.trim()) return act(async () => { throw new Error("Title is required"); });
    if (!draft.category) return act(async () => { throw new Error("Choose a category"); });
    const id = draft.id || uniqueSlug(draft.title, db.titles.map((t) => t.id));
    const clean: Title = {
      ...draft, id,
      videos: draft.videos.filter((v) => v.url.trim()).map((v) => ({ ...v, label: v.label || "Trailer" })),
      links: draft.links.filter((l) => l.url.trim()).map((l) => ({ ...l, label: l.label || "Open" })),
    };
    if (await act(() => upsert("titles", clean), "Title saved")) setDraft(null);
  };
  const duplicate = (t: Title) => act(() => upsert("titles", { ...structuredClone(t), id: uniqueSlug(t.title + " copy", db.titles.map((x) => x.id)), title: `${t.title} (Copy)`, createdAt: new Date().toISOString() }), "Title duplicated");

  return (
    <>
      <PageHeader title="Content / Titles" desc={`${db.titles.length} titles · movies, webseries, dramas, anime, cartoons — add, edit, duplicate or delete.`}>
        <Btn variant="primary" onClick={() => setDraft(blank())}>+ Add title</Btn>
      </PageHeader>
      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:max-w-3xl">
        <input value={q} onChange={(e) => { setQ(e.target.value); setLimit(20); }} placeholder="Search titles…" className={inputCls} />
        <select value={cat} onChange={(e) => { setCat(e.target.value); setLimit(20); }} className={inputCls}>
          <option value="" className="bg-neutral-900">All categories</option>
          {catOptions(db).map((o) => <option key={o.v} value={o.v} className="bg-neutral-900">{o.l}</option>)}
        </select>
      </div>
      {list.length === 0 ? <Empty>No titles found.</Empty> : (
        <div className="space-y-2">
          {list.slice(0, limit).map((t) => (
            <div key={t.id} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.poster || "/assets/posters/placeholder.svg"} alt="" className="h-20 w-14 shrink-0 rounded-md bg-black/40" style={{ objectFit: t.posterFit }} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{t.title}</p>
                <p className="truncate text-xs text-white/45">{catPath(db.categories, t.sub || t.category) || "Uncategorized"}</p>
                <p className="mt-0.5 text-xs text-white/40">{t.year} · ★ {t.rating} · {t.status} · {t.quality.join("/")}{t.trending && <span className="ml-2 rounded bg-[#e50914]/80 px-1.5 py-px text-[10px] font-bold text-white">TRENDING</span>}</p>
              </div>
              <div className="flex shrink-0 flex-col gap-1.5 sm:flex-row">
                <IconBtn title="Edit" onClick={() => setDraft(structuredClone(t))}><EditIcon width={16} height={16} /></IconBtn>
                <IconBtn title="Duplicate" onClick={() => duplicate(t)}><CopyIcon width={16} height={16} /></IconBtn>
                <IconBtn title="Delete" danger onClick={() => confirm(`Delete “${t.title}”?`) && act(() => remove("titles", t.id), "Title deleted")}><TrashIcon width={16} height={16} /></IconBtn>
              </div>
            </div>
          ))}
          {list.length > limit && <div className="pt-2 text-center"><Btn onClick={() => setLimit((l) => l + 20)}>Show more ({list.length - limit} left)</Btn></div>}
        </div>
      )}

      <Modal wide open={!!draft} onClose={() => setDraft(null)} title={isNew ? "Add title" : `Edit: ${draft?.title ?? ""}`}
        footer={<><Btn onClick={() => setDraft(null)}>Cancel</Btn><Btn variant="primary" onClick={save}>Save title</Btn></>}>
        {draft && (
          <div className="space-y-6">
            <Card title="Basic info">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <TextInput label="Title" value={draft.title} onChange={(v) => set("title", v)} className="lg:col-span-2" />
                <SelectInput label="Status" value={draft.status} onChange={(v) => set("status", v)} options={[...new Set([...db.filters.statuses, draft.status])].map((x) => ({ v: x, l: x }))} />
                <SelectInput label="Main category" value={draft.category} onChange={(v) => setDraft({ ...draft, category: v, sub: descendantIds(db, v).has(draft.sub) ? draft.sub : "" })} options={[{ v: "", l: "— Select —" }, ...catOptions(db).filter((o) => mains.some((m) => m.id === o.v))]} />
                <SelectInput label="Sub-category / industry" value={draft.sub} onChange={(v) => set("sub", v)} options={[{ v: "", l: "— None —" }, ...subOptions]} />
                <TextInput label="Original language" value={draft.language} onChange={(v) => set("language", v)} />
                <NumInput label="Release year" value={draft.year} onChange={(v) => set("year", v)} />
                <TextInput label="Release date" type="date" value={draft.releaseDate} onChange={(v) => set("releaseDate", v)} />
                <NumInput label="Rating (0–10)" value={draft.rating} min={0} max={10} step={0.1} onChange={(v) => set("rating", v)} />
                <TextInput label="Duration" value={draft.duration} onChange={(v) => set("duration", v)} placeholder="2h 10m or 45m / ep" />
                <TextInput label="Episodes / seasons" value={draft.episodes} onChange={(v) => set("episodes", v)} placeholder="2 Seasons · 20 Episodes" />
                <SelectInput label="Age rating" value={draft.ageRating} onChange={(v) => set("ageRating", v)} options={[...new Set([...db.filters.ageRatings, draft.ageRating])].map((x) => ({ v: x, l: x }))} />
                <TextInput label="Director / creator" value={draft.director} onChange={(v) => set("director", v)} />
                <NumInput label="Views (for Trending sort)" value={draft.views} min={0} onChange={(v) => set("views", v)} />
                <div className="flex items-end pb-2"><Toggle checked={draft.trending} onChange={(v) => set("trending", v)} label="Mark as trending" /></div>
              </div>
              <div className="mt-4 space-y-4">
                <TextArea label="Description / synopsis" value={draft.description} onChange={(v) => set("description", v)} rows={4} />
                <TagInput label="Genres" value={draft.genres} onChange={(v) => set("genres", v)} suggestions={db.filters.genres} />
                <ChipSelect label="Quality" options={db.filters.qualities} value={draft.quality} onChange={(v) => set("quality", v)} />
                <ChipSelect label="Dubbed languages / audio" options={db.filters.languages} value={draft.languages} onChange={(v) => set("languages", v)} />
                <TagInput label="Cast" value={draft.cast} onChange={(v) => set("cast", v)} placeholder="Add actor name + Enter" />
              </div>
            </Card>

            <Card title="Media manager">
              <div className="space-y-6">
                <ImageInput label="Poster (upload or URL)" value={draft.poster} onChange={(v) => set("poster", v)} aspect="2 / 3" maxW={900} previewClass="!w-32" fit={draft.posterFit} onFit={(v) => set("posterFit", v)} />
                <ImageInput label="Banner / backdrop (upload or URL)" value={draft.banner} onChange={(v) => set("banner", v)} />
                <GalleryEditor value={draft.gallery} onChange={(v) => set("gallery", v)} />
                <LinksEditor title="Videos / trailers (URL, YouTube link, or upload a short clip ≤ 3 MB)" value={draft.videos} onChange={(v) => set("videos", v)} allowVideoUpload addLabel="Add video / trailer" labelPlaceholder="Label (e.g. Official Trailer)" urlPlaceholder="YouTube / Vimeo / .mp4 URL" />
                <FitControl label="Poster fit on cards" value={draft.posterFit} onChange={(v) => set("posterFit", v)} />
              </div>
            </Card>

            <Card title="Dynamic links builder">
              <LinksEditor title="Action / watch / download links (unlimited)" value={draft.links} onChange={(v) => set("links", v)} addLabel="Add link" />
              <p className="mt-2 text-[11px] text-white/35">The first link becomes the main “Watch” button on the detail page. External URLs open in a new tab.</p>
            </Card>
          </div>
        )}
      </Modal>
    </>
  );
}
