"use client";
import { useState } from "react";
import type { Category, DB, Placement } from "@/lib/types";
import { move, remove, upsert } from "@/lib/store";
import { descendantIds } from "@/lib/queries";
import { uid, uniqueSlug } from "@/lib/utils";
import { ArrowDown, ArrowUp, EditIcon, PlusIcon, TrashIcon } from "@/components/site/icons";
import { Btn, Card, ColorField, Empty, IconBtn, Modal, PageHeader, SelectInput, TextArea, TextInput, act } from "../ui";
import { catOptions, treeRows } from "../helpers";

const PLACEMENTS: { v: Placement; l: string }[] = [
  { v: "navbar", l: "Top navbar (also in drawer menu)" },
  { v: "drawer", l: "Side drawer only" },
  { v: "both", l: "Navbar + drawer" },
  { v: "hidden", l: "Hidden (shown only as sub-category pill)" },
];
const PL_LABEL: Record<Placement, string> = { navbar: "Navbar", drawer: "Drawer", both: "Navbar + Drawer", hidden: "Sub only" };

export default function CategoriesSection({ db }: { db: DB }) {
  const [draft, setDraft] = useState<Category | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const rows = treeRows(db.categories);
  const exists = (id: string) => db.categories.some((c) => c.id === id);

  const blank = (parentId: string | null): Category => {
    const sibs = db.categories.filter((c) => (c.parentId ?? null) === parentId);
    const parent = parentId ? db.categories.find((c) => c.id === parentId) : null;
    return {
      id: uid("cat"), slug: "", name: "", parentId, placement: parentId ? "hidden" : "navbar",
      accentColor: parent?.accentColor ?? "#e50914", pageBgColor: parent?.pageBgColor ?? "#120a0c",
      order: sibs.length ? Math.max(...sibs.map((c) => c.order)) + 1 : 0, description: "",
    };
  };
  const open = (c: Category) => { setSlugTouched(exists(c.id)); setDraft(structuredClone(c)); };
  const set = <K extends keyof Category>(k: K, v: Category[K]) => setDraft((d) => (d ? { ...d, [k]: v } : d));

  const save = async () => {
    if (!draft) return;
    if (!draft.name.trim()) return act(async () => { throw new Error("Name is required"); });
    const taken = db.categories.filter((c) => c.id !== draft.id).map((c) => c.slug);
    const slug = draft.slug.trim() ? uniqueSlug(draft.slug, taken) : uniqueSlug(draft.name, taken);
    if (await act(() => upsert("categories", { ...draft, slug }), "Category saved")) setDraft(null);
  };
  const siblingsIds = (c: Category) => db.categories.filter((x) => (x.parentId ?? null) === (c.parentId ?? null)).sort((a, b) => a.order - b.order).map((x) => x.id);

  return (
    <>
      <PageHeader title="Categories & Sub-Categories" desc="Unlimited nested categories. Each has its own accent + page background color — the whole site recolors when visitors open it.">
        <Btn variant="primary" onClick={() => open(blank(null))}>+ Main category</Btn>
      </PageHeader>
      {rows.length === 0 ? <Empty>No categories yet.</Empty> : (
        <div className="space-y-2">
          {rows.map(({ cat: c, depth }) => {
            const sibs = siblingsIds(c);
            const count = db.titles.filter((t) => t.sub === c.id || (t.category === c.id && !t.sub)).length;
            return (
              <div key={c.id} style={{ marginLeft: Math.min(depth, 4) * 18 }} className="flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-2.5 pr-3">
                <div className="relative h-11 w-16 shrink-0 overflow-hidden rounded-lg border border-white/15" style={{ background: c.pageBgColor }}>
                  <span className="absolute -right-2 -top-2 h-8 w-8 rounded-full blur-md" style={{ background: c.accentColor }} />
                  <span className="absolute bottom-1.5 left-1.5 h-2 w-8 rounded-full" style={{ background: c.accentColor }} />
                </div>
                <div className="min-w-[8rem] flex-1">
                  <p className="font-semibold">{depth > 0 && <span className="mr-1 text-white/30">↳</span>}{c.name}</p>
                  <p className="text-xs text-white/40">/c/{c.slug} · {count} direct titles</p>
                </div>
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/70">{PL_LABEL[c.placement]}</span>
                <div className="flex gap-1.5">
                  <IconBtn title="Move up" disabled={sibs.indexOf(c.id) === 0} onClick={() => act(() => move("categories", sibs, c.id, -1))}><ArrowUp width={16} height={16} /></IconBtn>
                  <IconBtn title="Move down" disabled={sibs.indexOf(c.id) === sibs.length - 1} onClick={() => act(() => move("categories", sibs, c.id, 1))}><ArrowDown width={16} height={16} /></IconBtn>
                  <IconBtn title="Add sub-category" onClick={() => open(blank(c.id))}><PlusIcon width={16} height={16} /></IconBtn>
                  <IconBtn title="Edit" onClick={() => open(c)}><EditIcon width={16} height={16} /></IconBtn>
                  <IconBtn title="Delete" danger onClick={() => confirm(`Delete “${c.name}” and all its sub-categories? Titles stay but become uncategorized.`) && act(() => remove("categories", c.id), "Category deleted")}><TrashIcon width={16} height={16} /></IconBtn>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal open={!!draft} onClose={() => setDraft(null)} title={draft && exists(draft.id) ? "Edit category" : "New category"}
        footer={<><Btn onClick={() => setDraft(null)}>Cancel</Btn><Btn variant="primary" onClick={save}>Save category</Btn></>}>
        {draft && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label="Name" value={draft.name} onChange={(v) => { set("name", v); if (!slugTouched) set("slug", uniqueSlug(v, db.categories.filter((c) => c.id !== draft.id).map((c) => c.slug))); }} />
              <TextInput label="URL slug" value={draft.slug} onChange={(v) => { setSlugTouched(true); set("slug", v); }} hint={`/c/${draft.slug || "…"}`} />
              <SelectInput label="Parent category" value={draft.parentId ?? ""} onChange={(v) => set("parentId", v || null)} options={[{ v: "", l: "— None (main category) —" }, ...catOptions(db, descendantIds(db, draft.id))]} />
              <SelectInput label="Appears in" value={draft.placement} onChange={(v) => set("placement", v as Placement)} options={PLACEMENTS} />
            </div>
            <TextArea label="Short description" value={draft.description ?? ""} onChange={(v) => set("description", v)} rows={2} />
            <div className="grid gap-4 sm:grid-cols-2">
              <ColorField label="Page background color" value={draft.pageBgColor} onChange={(v) => set("pageBgColor", v)} />
              <ColorField label="Accent / glow color" value={draft.accentColor} onChange={(v) => set("accentColor", v)} />
            </div>
            <Card title="Live preview">
              <div className="relative h-32 overflow-hidden rounded-xl border border-white/10 transition-colors duration-700" style={{ background: draft.pageBgColor }}>
                <div className="absolute inset-0 opacity-30" style={{ background: `radial-gradient(ellipse 70% 90% at 50% 0%, ${draft.accentColor}, transparent 75%)` }} />
                <div className="relative p-4"><p className="text-xl font-black">{draft.name || "Category name"}</p><span className="mt-3 inline-block rounded-full px-4 py-1.5 text-xs font-bold" style={{ background: draft.accentColor }}>Sub-category pill</span></div>
              </div>
            </Card>
          </div>
        )}
      </Modal>
    </>
  );
}
