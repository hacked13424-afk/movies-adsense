import type { Category, DB } from "@/lib/types";
import { byOrder } from "@/lib/queries";

export interface TreeRow {
  cat: Category;
  depth: number;
}

/** Depth-first ordered flat list of the category tree. */
export function treeRows(cats: Category[], parentId: string | null = null, depth = 0): TreeRow[] {
  return cats
    .filter((c) => (c.parentId ?? null) === parentId)
    .sort(byOrder)
    .flatMap((c) => [{ cat: c, depth }, ...treeRows(cats, c.id, depth + 1)]);
}

export function catPath(cats: Category[], id: string): string {
  const out: string[] = [];
  let cur = cats.find((c) => c.id === id);
  while (cur) {
    out.unshift(cur.name);
    cur = cur.parentId ? cats.find((c) => c.id === cur!.parentId) : undefined;
  }
  return out.join(" › ");
}

export const catOptions = (db: DB, exclude: Set<string> = new Set()) =>
  treeRows(db.categories)
    .filter((r) => !exclude.has(r.cat.id))
    .map((r) => ({ v: r.cat.id, l: `${"\u00A0\u00A0\u00A0".repeat(r.depth)}${r.depth ? "↳ " : ""}${r.cat.name}` }));
