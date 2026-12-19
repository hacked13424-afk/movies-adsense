"use client";
import { useState } from "react";
import type { DB, Settings } from "@/lib/types";
import { commit } from "@/lib/store";
import { Btn, Card, ColorField, FitControl, ImageInput, NumInput, PageHeader, SelectInput, TextArea, TextInput, act } from "../ui";
import { SecurityCard } from "./SecuritySection";

export default function SettingsSection({ db }: { db: DB }) {
  const [s, setS] = useState<Settings>(db.settings);
  const set = <K extends keyof Settings>(k: K, v: Settings[K]) => setS((p) => ({ ...p, [k]: v }));
  const soc = (k: keyof Settings["social"], v: string) => setS((p) => ({ ...p, social: { ...p.social, [k]: v } }));
  const dirty = JSON.stringify(s) !== JSON.stringify(db.settings);
  const save = () => act(() => commit((d) => ({ ...d, settings: s })), "Settings saved");
  return (
    <>
      <PageHeader title="Site Settings" desc="Global branding, contact info, SEO, appearance and media sizing.">
        <Btn variant="primary" onClick={save} disabled={!dirty}>{dirty ? "Save changes" : "Saved ✓"}</Btn>
      </PageHeader>
      <div className="space-y-4">
        <Card title="Branding">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextInput label="Website name" value={s.siteName} onChange={(v) => set("siteName", v)} />
            <TextInput label="Tagline" value={s.tagline} onChange={(v) => set("tagline", v)} />
          </div>
          <div className="mt-5 grid gap-6 xl:grid-cols-2">
            <div className="space-y-4">
              <ImageInput label="Logo (URL or upload)" value={s.logo} onChange={(v) => set("logo", v)} aspect="5 / 1" maxW={800} previewClass="!w-full sm:!w-56 bg-neutral-900" fit="contain" onFit={undefined} />
              <div className="grid gap-4 sm:grid-cols-2">
                <NumInput label="Logo height (px)" value={s.logoHeight} min={16} max={90} onChange={(v) => set("logoHeight", v)} />
                <NumInput label="Logo max width (px)" value={s.logoMaxWidth} min={40} max={420} onChange={(v) => set("logoMaxWidth", v)} />
              </div>
              <p className="text-[11px] text-white/35">Logos always keep their aspect ratio (object-fit: contain).</p>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-semibold text-white/65">Live navbar preview</p>
              <div className="flex h-16 items-center rounded-xl border border-white/10 bg-black/50 px-4">
                {s.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.logo} alt="" style={{ height: s.logoHeight, maxWidth: s.logoMaxWidth, width: "auto", objectFit: "contain" }} />
                ) : <b className="text-xl text-[#e50914]">{s.siteName}</b>}
              </div>
              <ImageInput label="Favicon (URL or upload)" value={s.favicon} onChange={(v) => set("favicon", v)} aspect="1 / 1" maxW={128} previewClass="!w-16" />
            </div>
          </div>
        </Card>

        <Card title="Contact & social links">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextInput label="Contact email" value={s.contactEmail} onChange={(v) => set("contactEmail", v)} type="email" />
            <TextInput label="Contact phone" value={s.contactPhone} onChange={(v) => set("contactPhone", v)} />
            {(Object.keys(s.social) as (keyof Settings["social"])[]).map((k) => (
              <TextInput key={k} label={k[0].toUpperCase() + k.slice(1)} value={s.social[k]} onChange={(v) => soc(k, v)} placeholder="https://…" />
            ))}
          </div>
        </Card>

        <Card title="Footer & SEO">
          <div className="grid gap-4">
            <TextArea label="Footer text" value={s.footerText} onChange={(v) => set("footerText", v)} rows={3} />
            <TextInput label="SEO meta title" value={s.seoTitle} onChange={(v) => set("seoTitle", v)} />
            <TextArea label="SEO meta description" value={s.seoDescription} onChange={(v) => set("seoDescription", v)} rows={2} />
          </div>
        </Card>

        <Card title="Appearance & media sizing">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <ColorField label="Default accent color" value={s.accentColor} onChange={(v) => set("accentColor", v)} />
            <ColorField label="Default page background" value={s.pageBgColor} onChange={(v) => set("pageBgColor", v)} />
            <NumInput label="Hero banner height (% of screen)" value={s.heroHeightVh} min={40} max={100} onChange={(v) => set("heroHeightVh", v)} hint="Auto-scales smaller on phones" />
            <NumInput label="Slide interval (ms)" value={s.heroInterval} min={1500} max={20000} step={100} onChange={(v) => set("heroInterval", v)} hint="3500 = 3.5 seconds" />
            <SelectInput label="Poster aspect ratio" value={s.posterAspect} onChange={(v) => set("posterAspect", v)} options={[{ v: "2/3", l: "2:3 (portrait)" }, { v: "3/4", l: "3:4" }, { v: "1/1", l: "1:1 (square)" }, { v: "4/5", l: "4:5" }, { v: "16/9", l: "16:9 (landscape)" }]} />
            <FitControl label="Poster fit mode" value={s.posterFit} onChange={(v) => set("posterFit", v)} />
            <FitControl label="Hero banner fit (default)" value={s.heroFit} onChange={(v) => set("heroFit", v)} />
          </div>
        </Card>

        <SecurityCard />
        <div className="flex justify-end"><Btn variant="primary" onClick={save} disabled={!dirty}>{dirty ? "Save changes" : "Saved ✓"}</Btn></div>
      </div>
    </>
  );
}
