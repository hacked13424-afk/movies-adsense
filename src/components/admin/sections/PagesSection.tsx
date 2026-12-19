"use client";
import { useState } from "react";
import type { CustomPage, DB } from "@/lib/types";
import { move, remove, upsert } from "@/lib/store";
import { byOrder } from "@/lib/queries";
import { sanitizeHtml, uid, uniqueSlug } from "@/lib/utils";
import { ArrowDown, ArrowUp, EditIcon, TrashIcon } from "@/components/site/icons";
import { Btn, Empty, IconBtn, ImageInput, Modal, PageHeader, RichEditor, TextInput, Toggle, Field, act } from "../ui";

export default function PagesSection({ db }: { db: DB }) {
  const [draft, setDraft] = useState<CustomPage | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const pages = [...db.pages].sort(byOrder);
  const ids = pages.map((p) => p.id);
  const exists = (id: string) => db.pages.some((p) => p.id === id);
  const set = <K extends keyof CustomPage>(k: K, v: CustomPage[K]) => setDraft((d) => (d ? { ...d, [k]: v } : d));
  const open = (p: CustomPage) => { setSlugTouched(exists(p.id)); setDraft(structuredClone(p)); };
  const blank = (): CustomPage => ({ id: uid("p"), slug: "", title: "", banner: "", bannerFit: "cover", content: "<p>Start writing…</p>", showInDrawer: true, showInFooter: false, order: pages.length ? Math.max(...pages.map((p) => p.order)) + 1 : 0 });

  const save = async () => {
    if (!draft) return;
    if (!draft.title.trim()) return act(async () => { throw new Error("Page title is required"); });
    const taken = db.pages.filter((p) => p.id !== draft.id).map((p) => p.slug);
    const slug = uniqueSlug(draft.slug || draft.title, taken);
    if (await act(() => upsert("pages", { ...draft, slug, content: sanitizeHtml(draft.content) }), "Page saved")) setDraft(null);
  };

  return (
    <>
      <PageHeader title="Custom Pages (CMS)" desc="Create unlimited pages — About, Contact, Privacy, DMCA, schedules, announcements. They appear at /p/your-slug and can be listed in the side drawer and footer.">
        <Btn variant="primary" onClick={() => open(blank())}>+ New page</Btn>
      </PageHeader>
      {pages.length === 0 ? <Empty>No pages yet.</Empty> : (
        <div className="space-y-2">
          {pages.map((p) => (
            <div key={p.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
              <div className="h-12 w-20 shrink-0 overflow-hidden rounded-lg bg-black/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {p.banner && <img src={p.banner} alt="" className="h-full w-full" style={{ objectFit: p.bannerFit }} />}
              </div>
              <div className="min-w-[8rem] flex-1">
                <p className="font-semibold">{p.title}</p>
                <p className="text-xs text-white/40">/p/{p.slug}</p>
              </div>
              <div className="flex gap-1.5 text-[11px] font-semibold">
                {p.showInDrawer && <span className="rounded-full bg-white/10 px-2.5 py-1">Drawer</span>}
                {p.showInFooter && <span className="rounded-full bg-white/10 px-2.5 py-1">Footer</span>}
              </div>
              <div className="flex gap-1.5">
                <IconBtn title="Move up" disabled={ids.indexOf(p.id) === 0} onClick={() => act(() => move("pages", ids, p.id, -1))}><ArrowUp width={16} height={16} /></IconBtn>
                <IconBtn title="Move down" disabled={ids.indexOf(p.id) === ids.length - 1} onClick={() => act(() => move("pages", ids, p.id, 1))}><ArrowDown width={16} height={16} /></IconBtn>
                <IconBtn title="Edit" onClick={() => open(p)}><EditIcon width={16} height={16} /></IconBtn>
                <IconBtn title="Delete" danger onClick={() => confirm(`Delete page “${p.title}”?`) && act(() => remove("pages", p.id), "Page deleted")}><TrashIcon width={16} height={16} /></IconBtn>
              </div>
            </div>
          ))}
        </div>
      )}
      <Modal wide open={!!draft} onClose={() => setDraft(null)} title={draft && exists(draft.id) ? "Edit page" : "New page"}
        footer={<><Btn onClick={() => setDraft(null)}>Cancel</Btn><Btn variant="primary" onClick={save}>Save page</Btn></>}>
        {draft && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label="Page title" value={draft.title} onChange={(v) => { set("title", v); if (!slugTouched) set("slug", uniqueSlug(v, db.pages.filter((p) => p.id !== draft.id).map((p) => p.slug))); }} />
              <TextInput label="Slug / URL" value={draft.slug} onChange={(v) => { setSlugTouched(true); set("slug", v); }} hint={`/p/${draft.slug || "…"}`} />
            </div>
            <ImageInput label="Banner image (upload or URL)" value={draft.banner} onChange={(v) => set("banner", v)} fit={draft.bannerFit} onFit={(v) => set("bannerFit", v)} />
            <Field label="Content (rich text)"><RichEditor key={draft.id} value={draft.content} onChange={(v) => set("content", v)} /></Field>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              <Toggle checked={draft.showInDrawer} onChange={(v) => set("showInDrawer", v)} label="Show in side drawer" />
              <Toggle checked={draft.showInFooter} onChange={(v) => set("showInFooter", v)} label="Show in footer" />
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
