"use client";
import { useCallback, useSyncExternalStore } from "react";
import { dataService, STORAGE_KEY } from "./services/dataService";
import type { CustomPage, DB, Category, Slide, Title } from "./types";

let state: DB | null = null;
let started = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

async function start() {
  if (started) return;
  started = true;
  state = await dataService.load();
  emit();
  window.addEventListener("storage", async (e) => {
    if (e.key === STORAGE_KEY) {
      state = await dataService.load();
      emit();
    }
  });
}

function subscribe(l: () => void) {
  listeners.add(l);
  start();
  return () => listeners.delete(l);
}

/** Returns the whole database, or null while loading (first client render). */
export function useDB(): DB | null {
  return useSyncExternalStore(subscribe, () => state, () => null);
}

/** Apply an immutable update and persist. Throws (and rolls back) if persistence fails (e.g. storage quota). */
export async function commit(updater: (db: DB) => DB) {
  if (!state) return;
  const prev = state;
  state = updater(prev);
  emit();
  try {
    await dataService.save(state);
  } catch (e) {
    state = prev;
    emit();
    throw new Error("Storage is full — could not save. Use smaller images/videos, or paste a URL instead of uploading.");
  }
}

export async function replaceDB(db: DB) {
  const prev = state;
  state = db;
  emit();
  try {
    await dataService.save(db);
  } catch {
    state = prev;
    emit();
    throw new Error("Backup is too large for browser storage.");
  }
}

export async function resetDB() {
  state = await dataService.reset();
  emit();
}

export function getDB() {
  return state;
}

/* ---------- collection helpers (kept generic so they map 1:1 to REST/Supabase calls) ---------- */
type Coll = { categories: Category; titles: Title; slides: Slide; pages: CustomPage };
export function upsert<K extends keyof Coll>(key: K, item: Coll[K]) {
  return commit((db) => {
    const list = db[key] as unknown as Coll[K][];
    const exists = list.some((x) => (x as { id: string }).id === (item as { id: string }).id);
    const next = exists ? list.map((x) => ((x as { id: string }).id === (item as { id: string }).id ? item : x)) : [...list, item];
    return { ...db, [key]: next };
  });
}
export function remove<K extends keyof Coll>(key: K, id: string) {
  return commit((db) => {
    const next = { ...db, [key]: (db[key] as unknown as { id: string }[]).filter((x) => x.id !== id) } as DB;
    if (key === "categories") {
      // cascade: remove children, detach titles
      const ids = new Set<string>([id]);
      let grew = true;
      while (grew) {
        grew = false;
        for (const c of next.categories) if (c.parentId && ids.has(c.parentId) && !ids.has(c.id)) { ids.add(c.id); grew = true; }
      }
      next.categories = next.categories.filter((c) => !ids.has(c.id));
      next.slides = next.slides.filter((s) => !ids.has(s.target));
      next.titles = next.titles.map((t) => ({ ...t, category: ids.has(t.category) ? "" : t.category, sub: ids.has(t.sub) ? "" : t.sub }));
    }
    return next;
  });
}
/** Moves an item up/down inside a (filtered) ordered list by swapping `order` values. */
export function move<K extends "categories" | "slides" | "pages">(key: K, orderedIds: string[], id: string, dir: -1 | 1) {
  const i = orderedIds.indexOf(id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= orderedIds.length) return Promise.resolve();
  const ids = [...orderedIds];
  [ids[i], ids[j]] = [ids[j], ids[i]];
  return commit((db) => ({
    ...db,
    [key]: (db[key] as unknown as { id: string; order: number }[]).map((x) => (ids.includes(x.id) ? { ...x, order: ids.indexOf(x.id) } : x)),
  }));
}

/* ---------- watchlist (per-browser) ---------- */
const WL = "cineverse_watchlist";
let wl: string[] | null = null;
const wlListeners = new Set<() => void>();
const EMPTY: string[] = [];
function readWL(): string[] {
  if (wl) return wl;
  try { wl = JSON.parse(localStorage.getItem(WL) || "[]"); } catch { wl = []; }
  return wl!;
}
export function useWatchlist() {
  const list = useSyncExternalStore(
    (l) => { wlListeners.add(l); return () => wlListeners.delete(l); },
    readWL,
    () => EMPTY,
  );
  const toggle = useCallback((id: string) => {
    const cur = readWL();
    wl = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
    try { localStorage.setItem(WL, JSON.stringify(wl)); } catch { /* ignore */ }
    wlListeners.forEach((l) => l());
  }, []);
  return { list, toggle };
}
