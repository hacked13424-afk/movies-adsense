import type { Category, DB, Slide, Title } from "./types";

export const byOrder = <T extends { order: number }>(a: T, b: T) => a.order - b.order;

export const mainCategories = (db: DB) => db.categories.filter((c) => !c.parentId).sort(byOrder);
export const childrenOf = (db: DB, id: string) => db.categories.filter((c) => c.parentId === id).sort(byOrder);
export const navbarCategories = (db: DB) => mainCategories(db).filter((c) => c.placement === "navbar" || c.placement === "both");
export const drawerCategories = (db: DB) => mainCategories(db).filter((c) => c.placement !== "hidden");
export const findCategory = (db: DB, slugOrId: string) => db.categories.find((c) => c.slug === slugOrId || c.id === slugOrId);
export const categoryName = (db: DB, id: string) => db.categories.find((c) => c.id === id)?.name ?? "";

/** All category ids belonging to a category (itself + descendants). */
export function descendantIds(db: DB, id: string): Set<string> {
  const ids = new Set<string>([id]);
  let grew = true;
  while (grew) {
    grew = false;
    for (const c of db.categories) if (c.parentId && ids.has(c.parentId) && !ids.has(c.id)) { ids.add(c.id); grew = true; }
  }
  return ids;
}

export function titlesInCategory(db: DB, cat: Category): Title[] {
  const ids = descendantIds(db, cat.id);
  return db.titles.filter((t) => ids.has(t.category) || ids.has(t.sub));
}

export interface Filters {
  year: string;
  genre: string;
  quality: string;
  language: string;
  status: string;
  sort: "latest" | "trending" | "rating";
  q?: string;
}
export const emptyFilters: Filters = { year: "", genre: "", quality: "", language: "", status: "", sort: "latest" };

export function applyFilters(list: Title[], f: Filters): Title[] {
  const q = f.q?.trim().toLowerCase();
  const out = list.filter(
    (t) =>
      (!f.year || String(t.year) === f.year) &&
      (!f.genre || t.genres.includes(f.genre)) &&
      (!f.quality || t.quality.includes(f.quality)) &&
      (!f.language || t.languages.includes(f.language)) &&
      (!f.status || t.status === f.status) &&
      (!q || [t.title, t.description, t.cast.join(" "), t.genres.join(" "), t.director, t.language].join(" ").toLowerCase().includes(q)),
  );
  const sorters: Record<Filters["sort"], (a: Title, b: Title) => number> = {
    latest: (a, b) => (b.releaseDate || "").localeCompare(a.releaseDate || ""),
    trending: (a, b) => b.views - a.views,
    rating: (a, b) => b.rating - a.rating,
  };
  return [...out].sort(sorters[f.sort]);
}

export function slidesFor(db: DB, target: string): Slide[] {
  return db.slides.filter((s) => s.target === target && s.active).sort(byOrder);
}

/** Fallback when no manual slides exist: build slides from trending titles. */
export function fallbackSlides(titles: Title[], target: string): Slide[] {
  return [...titles]
    .sort((a, b) => Number(b.trending) - Number(a.trending) || b.views - a.views)
    .slice(0, 4)
    .map((t, i) => ({
      id: `auto_${t.id}`, target, title: t.title, description: t.description, image: t.banner, fit: "cover" as const, heightVh: 0,
      tag: i === 0 ? "Featured" : "Trending", rating: t.rating, duration: t.episodes || t.duration, year: t.year,
      quality: t.quality.includes("4K") ? "4K" : "HD", ageRating: t.ageRating, genres: t.genres, titleId: t.id,
      actionLabel: "Watch", actionUrl: "", active: true, order: i,
    }));
}

export function relatedTitles(db: DB, t: Title, n = 12): Title[] {
  return db.titles
    .filter((x) => x.id !== t.id)
    .map((x) => ({
      x,
      score: (x.sub && x.sub === t.sub ? 4 : 0) + (x.category === t.category ? 2 : 0) + x.genres.filter((g) => t.genres.includes(g)).length,
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || b.x.rating - a.x.rating)
    .slice(0, n)
    .map((r) => r.x);
}
