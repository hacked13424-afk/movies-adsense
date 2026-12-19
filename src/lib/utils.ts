import type { Category, Title } from "./types";

export const uid = (p = "id") => `${p}_${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`;

export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export function uniqueSlug(base: string, taken: string[]) {
  let s = slugify(base) || "item";
  let n = 2;
  const orig = s;
  while (taken.includes(s)) s = `${orig}-${n++}`;
  return s;
}

export const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");

/** Very small HTML sanitizer for admin-authored rich content. */
export function sanitizeHtml(html: string): string {
  return html
    .replace(/<\s*(script|style|iframe\s+srcdoc|object|embed|link|meta)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|style|object|embed|link|meta)[^>]*\/?>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*("|')\s*javascript:[^"']*\2/gi, '$1="#"');
}

export function qualityBadge(q: string[]): string {
  if (q.includes("4K")) return "4K";
  if (q.includes("1080p") || q.includes("720p")) return "HD";
  return q[0] ? "SD" : "";
}

export function embedInfo(url: string): { kind: "iframe" | "video"; src: string } {
  const u = url.trim();
  const yt = u.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) return { kind: "iframe", src: `https://www.youtube.com/embed/${yt[1]}` };
  const vm = u.match(/vimeo\.com\/(\d+)/);
  if (vm) return { kind: "iframe", src: `https://player.vimeo.com/video/${vm[1]}` };
  if (u.startsWith("data:video") || u.startsWith("blob:") || /\.(mp4|webm|ogg|mov|m4v)(\?|$)/i.test(u) || u.startsWith("/")) return { kind: "video", src: u };
  return { kind: "iframe", src: u };
}

export const isExternal = (u: string) => /^https?:\/\//i.test(u);

export function categoryTrail(cats: Category[], id: string): Category[] {
  const out: Category[] = [];
  let cur = cats.find((c) => c.id === id);
  while (cur) {
    out.unshift(cur);
    cur = cur.parentId ? cats.find((c) => c.id === cur!.parentId) : undefined;
  }
  return out;
}

export function titleCategoryId(t: Title) {
  return t.sub || t.category;
}

export const fmtViews = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}K` : String(n));

export function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => res(String(fr.result));
    fr.onerror = () => rej(fr.error);
    fr.readAsDataURL(file);
  });
}

/** Reads an image file, downsizes it (keeps aspect ratio) and returns a compressed data URL. */
export async function readImageFile(file: File, maxW = 1920): Promise<string> {
  if (file.type === "image/svg+xml" || file.type === "image/gif") return readFileAsDataURL(file);
  const src = await readFileAsDataURL(file);
  return new Promise((res) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxW / img.width);
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      const ctx = c.getContext("2d");
      if (!ctx) return res(src);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      const png = file.type === "image/png" && file.size < 250_000;
      res(c.toDataURL(png ? "image/png" : "image/jpeg", 0.82));
    };
    img.onerror = () => res(src);
    img.src = src;
  });
}

export function downloadFile(name: string, text: string, type = "application/json") {
  const blob = new Blob([text], { type });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
