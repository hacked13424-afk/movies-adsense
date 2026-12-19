"use client";
import { useEffect, useId, useRef, useState } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { readFileAsDataURL, readImageFile, uid } from "@/lib/utils";
import type { Fit, LinkItem } from "@/lib/types";
import { toast } from "@/components/Toast";
import { ArrowDown, ArrowUp, CloseIcon, PlusIcon, TrashIcon } from "@/components/site/icons";

export const inputCls =
  "w-full rounded-lg border border-white/12 bg-white/5 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#e50914] focus:bg-white/8";

export async function act(fn: () => Promise<unknown>, ok?: string) {
  try {
    await fn();
    if (ok) toast(ok);
    return true;
  } catch (e) {
    toast((e as Error).message || "Something went wrong", "err");
    return false;
  }
}

export function Field({ label, hint, children, className = "" }: { label: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <label className={`block min-w-0 ${className}`}>
      <span className="mb-1.5 block text-xs font-semibold text-white/65">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[11px] text-white/35">{hint}</span>}
    </label>
  );
}

export function TextInput({ label, hint, value, onChange, type = "text", placeholder, className }: { label: string; hint?: string; value: string | number; onChange: (v: string) => void; type?: string; placeholder?: string; className?: string }) {
  return (
    <Field label={label} hint={hint} className={className}>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={inputCls} />
    </Field>
  );
}

export function NumInput({ label, hint, value, onChange, min, max, step, className }: { label: string; hint?: string; value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number; className?: string }) {
  return (
    <Field label={label} hint={hint} className={className}>
      <input type="number" value={Number.isFinite(value) ? value : 0} min={min} max={max} step={step} onChange={(e) => onChange(Number(e.target.value))} className={inputCls} />
    </Field>
  );
}

export function TextArea({ label, hint, value, onChange, rows = 4, className }: { label: string; hint?: string; value: string; onChange: (v: string) => void; rows?: number; className?: string }) {
  return (
    <Field label={label} hint={hint} className={className}>
      <textarea value={value} rows={rows} onChange={(e) => onChange(e.target.value)} className={`${inputCls} resize-y`} />
    </Field>
  );
}

export function SelectInput({ label, value, onChange, options, className, hint }: { label: string; value: string; onChange: (v: string) => void; options: { v: string; l: string }[]; className?: string; hint?: string }) {
  return (
    <Field label={label} className={className} hint={hint}>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={inputCls}>
        {options.map((o) => <option key={o.v} value={o.v} className="bg-neutral-900">{o.l}</option>)}
      </select>
    </Field>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="flex items-center gap-3 text-left text-sm text-white/85">
      <span className={`relative h-6 w-11 shrink-0 rounded-full transition ${checked ? "bg-[#e50914]" : "bg-white/20"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? "left-[22px]" : "left-0.5"}`} />
      </span>
      {label}
    </button>
  );
}

export function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <Field label={label}>
      <div className="flex items-center gap-2 rounded-lg border border-white/12 bg-white/5 p-1.5">
        <input type="color" value={/^#[0-9a-f]{6}$/i.test(value) ? value : "#000000"} onChange={(e) => onChange(e.target.value)} className="h-9 w-12 shrink-0 rounded" aria-label={label} />
        <input value={value} onChange={(e) => onChange(e.target.value)} className="min-w-0 flex-1 bg-transparent px-1 font-mono text-sm uppercase outline-none" maxLength={9} />
      </div>
    </Field>
  );
}

export function Btn({ variant = "ghost", className = "", ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "danger" | "soft" }) {
  const v = {
    primary: "bg-[#e50914] text-white hover:bg-[#ff1f2b]",
    ghost: "border border-white/15 bg-white/5 text-white/85 hover:bg-white/12",
    soft: "bg-white/10 text-white hover:bg-white/18",
    danger: "border border-red-500/40 bg-red-500/10 text-red-300 hover:bg-red-500/25",
  }[variant];
  return <button type="button" {...p} className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition disabled:opacity-50 ${v} ${className}`} />;
}

export function IconBtn({ title, danger, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { title: string; danger?: boolean }) {
  return <button type="button" aria-label={title} title={title} {...p} className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/5 transition hover:bg-white/15 disabled:opacity-30 ${danger ? "text-red-300 hover:bg-red-500/20" : "text-white/80"} ${p.className ?? ""}`} />;
}

export function Card({ title, children, actions, className = "" }: { title?: string; children: ReactNode; actions?: ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 ${className}`}>
      {(title || actions) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          {title && <h3 className="text-base font-bold">{title}</h3>}
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

export function PageHeader({ title, desc, children }: { title: string; desc?: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-black tracking-tight sm:text-3xl">{title}</h1>
        {desc && <p className="mt-1 max-w-2xl text-sm text-white/50">{desc}</p>}
      </div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

export function Modal({ open, title, onClose, children, footer, wide }: { open: boolean; title: string; onClose: () => void; children: ReactNode; footer?: ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", esc); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`fade-in flex max-h-[94dvh] w-full flex-col rounded-t-2xl border border-white/12 bg-[#101016] shadow-2xl sm:rounded-2xl ${wide ? "sm:max-w-5xl" : "sm:max-w-2xl"}`}>
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
          <h2 className="truncate text-lg font-bold">{title}</h2>
          <IconBtn title="Close" onClick={onClose}><CloseIcon width={18} height={18} /></IconBtn>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">{children}</div>
        {footer && <div className="flex flex-wrap justify-end gap-2 border-t border-white/10 px-4 py-3 sm:px-5">{footer}</div>}
      </div>
    </div>
  );
}

/** Free-form chips with optional suggestions. */
export function TagInput({ label, value, onChange, suggestions = [], placeholder = "Type and press Enter" }: { label: string; value: string[]; onChange: (v: string[]) => void; suggestions?: string[]; placeholder?: string }) {
  const [txt, setTxt] = useState("");
  const id = useId();
  const add = (v: string) => {
    const s = v.trim();
    if (s && !value.includes(s)) onChange([...value, s]);
    setTxt("");
  };
  return (
    <Field label={label}>
      <div className="flex flex-wrap gap-1.5 rounded-lg border border-white/12 bg-white/5 p-2">
        {value.map((v) => (
          <span key={v} className="inline-flex items-center gap-1 rounded-full bg-white/12 py-1 pl-3 pr-1.5 text-xs">
            {v}
            <button type="button" onClick={() => onChange(value.filter((x) => x !== v))} aria-label={`Remove ${v}`} className="grid h-4 w-4 place-items-center rounded-full hover:bg-white/20"><CloseIcon width={11} height={11} /></button>
          </span>
        ))}
        <input
          list={id}
          value={txt}
          onChange={(e) => { const v = e.target.value; if (suggestions.includes(v)) add(v); else setTxt(v); }}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); add(txt); } }}
          onBlur={() => add(txt)}
          placeholder={placeholder}
          className="min-w-[8rem] flex-1 bg-transparent px-1.5 py-1 text-sm outline-none placeholder:text-white/30"
        />
        <datalist id={id}>{suggestions.filter((s) => !value.includes(s)).map((s) => <option key={s} value={s} />)}</datalist>
      </div>
    </Field>
  );
}

/** Multi-toggle chips from a fixed option list. */
export function ChipSelect({ label, options, value, onChange }: { label: string; options: string[]; value: string[]; onChange: (v: string[]) => void }) {
  const all = Array.from(new Set([...options, ...value]));
  return (
    <Field label={label}>
      <div className="flex flex-wrap gap-1.5">
        {all.map((o) => {
          const on = value.includes(o);
          return (
            <button key={o} type="button" onClick={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])} className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${on ? "border-transparent bg-[#e50914] text-white" : "border-white/12 bg-white/5 text-white/70 hover:bg-white/12"}`}>
              {o}
            </button>
          );
        })}
      </div>
    </Field>
  );
}

export function FitControl({ value, onChange, label = "Image fit" }: { value: Fit; onChange: (v: Fit) => void; label?: string }) {
  return (
    <Field label={label} hint="cover = fills & crops · contain = shows whole image">
      <div className="inline-flex overflow-hidden rounded-lg border border-white/12">
        {(["cover", "contain"] as Fit[]).map((f) => (
          <button key={f} type="button" onClick={() => onChange(f)} className={`px-4 py-2 text-xs font-semibold capitalize ${value === f ? "bg-[#e50914]" : "bg-white/5 hover:bg-white/12"}`}>{f}</button>
        ))}
      </div>
    </Field>
  );
}

/** Image input: URL OR upload from computer (compressed data-URL), with live preview + optional fit control. */
export function ImageInput({ label, value, onChange, fit, onFit, aspect = "16 / 9", maxW = 1920, previewClass = "" }: { label: string; value: string; onChange: (v: string) => void; fit?: Fit; onFit?: (f: Fit) => void; aspect?: string; maxW?: number; previewClass?: string }) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const isData = value.startsWith("data:");
  const pick = async (f?: File) => {
    if (!f) return;
    if (!f.type.startsWith("image/")) return toast("Please choose an image file", "err");
    setBusy(true);
    try { onChange(await readImageFile(f, maxW)); } catch { toast("Could not read the image", "err"); }
    setBusy(false);
  };
  return (
    <div className="space-y-2">
      <span className="block text-xs font-semibold text-white/65">{label}</span>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className={`relative w-full shrink-0 overflow-hidden rounded-xl border border-dashed border-white/20 bg-black/30 sm:w-48 ${previewClass}`} style={{ aspectRatio: aspect }}>
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" style={{ width: "100%", height: "100%", objectFit: fit || "cover" }} />
          ) : (
            <span className="absolute inset-0 grid place-items-center text-xs text-white/35">No image</span>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <input
            value={isData ? "(uploaded image — stored in browser data)" : value}
            readOnly={isData}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste image URL or /assets/… path"
            className={inputCls}
          />
          <div className="flex flex-wrap gap-2">
            <Btn variant="soft" onClick={() => ref.current?.click()} disabled={busy}>{busy ? "Processing…" : "⬆ Upload from computer"}</Btn>
            {value && <Btn variant="danger" onClick={() => onChange("")}>Remove</Btn>}
          </div>
          <input ref={ref} type="file" accept="image/*" hidden onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
          {fit && onFit && <FitControl value={fit} onChange={onFit} />}
        </div>
      </div>
    </div>
  );
}

/** Unlimited image gallery (multi-upload + URL). */
export function GalleryEditor({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState("");
  const addFiles = async (files: FileList | null) => {
    if (!files) return;
    const out: string[] = [];
    for (const f of Array.from(files)) if (f.type.startsWith("image/")) out.push(await readImageFile(f, 1400));
    if (out.length) onChange([...value, ...out]);
  };
  return (
    <div className="space-y-3">
      <span className="block text-xs font-semibold text-white/65">Gallery images (unlimited)</span>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
        {value.map((g, i) => (
          <div key={g.slice(-40) + i} className="group relative aspect-video overflow-hidden rounded-lg border border-white/12 bg-black/30">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={g} alt="" className="h-full w-full object-cover" />
            <button type="button" onClick={() => onChange(value.filter((_, k) => k !== i))} aria-label="Remove image" className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-black/70 text-red-300 hover:bg-red-600 hover:text-white"><CloseIcon width={14} height={14} /></button>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <input value={url} onChange={(e) => setUrl(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && url.trim()) { onChange([...value, url.trim()]); setUrl(""); } }} placeholder="Image URL…" className={`${inputCls} min-w-0 flex-1`} />
        <Btn variant="soft" onClick={() => { if (url.trim()) { onChange([...value, url.trim()]); setUrl(""); } }}><PlusIcon width={15} height={15} /> Add URL</Btn>
        <Btn variant="soft" onClick={() => ref.current?.click()}>⬆ Upload images</Btn>
        <input ref={ref} type="file" accept="image/*" multiple hidden onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
      </div>
    </div>
  );
}

/** Labeled list builder used for videos (with optional file upload) and action links. */
export function LinksEditor({ title, value, onChange, allowVideoUpload, addLabel = "Add link", labelPlaceholder = "Button name (e.g. Mirror 1)", urlPlaceholder = "https://…" }: { title: string; value: LinkItem[]; onChange: (v: LinkItem[]) => void; allowVideoUpload?: boolean; addLabel?: string; labelPlaceholder?: string; urlPlaceholder?: string }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [target, setTarget] = useState<string | null>(null);
  const upd = (id: string, p: Partial<LinkItem>) => onChange(value.map((l) => (l.id === id ? { ...l, ...p } : l)));
  const swap = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= value.length) return;
    const a = [...value];
    [a[i], a[j]] = [a[j], a[i]];
    onChange(a);
  };
  const upload = async (f?: File) => {
    if (!f || !target) return;
    if (f.size > 3 * 1024 * 1024) return toast("Video is larger than 3 MB — browser storage can't hold it. Host it and paste the URL instead.", "err");
    upd(target, { url: await readFileAsDataURL(f) });
    toast("Video embedded");
  };
  return (
    <div className="space-y-2.5">
      <span className="block text-xs font-semibold text-white/65">{title}</span>
      {value.map((l, i) => (
        <div key={l.id} className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-2.5 lg:flex-row lg:items-center">
          <input value={l.label} onChange={(e) => upd(l.id, { label: e.target.value })} placeholder={labelPlaceholder} className={`${inputCls} lg:w-56`} />
          <input value={l.url.startsWith("data:") ? "(uploaded file — stored in browser data)" : l.url} readOnly={l.url.startsWith("data:")} onChange={(e) => upd(l.id, { url: e.target.value })} placeholder={urlPlaceholder} className={`${inputCls} lg:flex-1`} />
          <div className="flex gap-1.5">
            {allowVideoUpload && <Btn variant="soft" onClick={() => { setTarget(l.id); fileRef.current?.click(); }}>⬆ Video</Btn>}
            <IconBtn title="Move up" onClick={() => swap(i, -1)} disabled={i === 0}><ArrowUp width={16} height={16} /></IconBtn>
            <IconBtn title="Move down" onClick={() => swap(i, 1)} disabled={i === value.length - 1}><ArrowDown width={16} height={16} /></IconBtn>
            <IconBtn title="Delete" danger onClick={() => onChange(value.filter((x) => x.id !== l.id))}><TrashIcon width={16} height={16} /></IconBtn>
          </div>
        </div>
      ))}
      <Btn variant="soft" onClick={() => onChange([...value, { id: uid("l"), label: "", url: "" }])}><PlusIcon width={15} height={15} /> {addLabel}</Btn>
      {allowVideoUpload && <input ref={fileRef} type="file" accept="video/*" hidden onChange={(e) => { upload(e.target.files?.[0]); e.target.value = ""; }} />}
    </div>
  );
}

/** Light-weight rich text editor (contentEditable + toolbar) with HTML source toggle. */
export function RichEditor({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [src, setSrc] = useState(false);
  useEffect(() => {
    if (!src && ref.current) ref.current.innerHTML = value;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);
  const exec = (cmd: string, arg?: string) => {
    ref.current?.focus();
    document.execCommand(cmd, false, arg);
    onChange(ref.current?.innerHTML ?? "");
  };
  const tb = "rounded-md px-2.5 py-1.5 text-xs font-semibold text-white/80 hover:bg-white/15";
  return (
    <div className="rounded-lg border border-white/12 bg-white/5">
      <div className="flex flex-wrap items-center gap-0.5 border-b border-white/10 p-1.5">
        <button type="button" className={tb} onClick={() => exec("bold")}><b>B</b></button>
        <button type="button" className={tb} onClick={() => exec("italic")}><i>I</i></button>
        <button type="button" className={tb} onClick={() => exec("underline")}><u>U</u></button>
        <button type="button" className={tb} onClick={() => exec("formatBlock", "h2")}>H2</button>
        <button type="button" className={tb} onClick={() => exec("formatBlock", "h3")}>H3</button>
        <button type="button" className={tb} onClick={() => exec("formatBlock", "p")}>¶</button>
        <button type="button" className={tb} onClick={() => exec("insertUnorderedList")}>• List</button>
        <button type="button" className={tb} onClick={() => exec("insertOrderedList")}>1. List</button>
        <button type="button" className={tb} onClick={() => { const u = prompt("Link URL"); if (u) exec("createLink", u); }}>Link</button>
        <button type="button" className={tb} onClick={() => { const u = prompt("Image URL"); if (u) exec("insertImage", u); }}>Image</button>
        <button type="button" className={tb} onClick={() => exec("removeFormat")}>Clear</button>
        <button type="button" className={`${tb} ml-auto ${src ? "bg-white/15" : ""}`} onClick={() => setSrc((s) => !s)}>{"</>"} HTML</button>
      </div>
      {src ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={12} className="w-full resize-y bg-transparent p-3 font-mono text-xs outline-none" />
      ) : (
        <div ref={ref} contentEditable suppressContentEditableWarning onInput={() => onChange(ref.current?.innerHTML ?? "")} className="rich min-h-48 p-3 text-sm outline-none" />
      )}
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="rounded-xl border border-dashed border-white/15 px-6 py-12 text-center text-sm text-white/45">{children}</div>;
}
