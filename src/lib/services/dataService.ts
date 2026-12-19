/**
 * Data service layer.
 * The UI only talks to the `DataService` interface. The default implementation persists
 * the whole database as structured JSON in localStorage. To move to Supabase / Firebase /
 * a REST API later, implement `DataService` (load / save / reset) and export it as `dataService`.
 */
import { buildSeed, defaultFilters, defaultSettings, DB_VERSION } from "../seed";
import type { DB } from "../types";

export interface DataService {
  load(): Promise<DB>;
  save(db: DB): Promise<void>;
  reset(): Promise<DB>;
  exportJSON(db: DB): string;
  importJSON(json: string): DB;
}

const KEY = "cineverse_db_v1";

function normalize(raw: Partial<DB>): DB {
  const seed = buildSeed();
  return {
    version: DB_VERSION,
    settings: { ...defaultSettings, ...(raw.settings ?? {}), social: { ...defaultSettings.social, ...(raw.settings?.social ?? {}) } },
    filters: { ...defaultFilters, ...(raw.filters ?? {}) },
    categories: raw.categories ?? seed.categories,
    titles: raw.titles ?? seed.titles,
    slides: raw.slides ?? seed.slides,
    pages: raw.pages ?? seed.pages,
  };
}

class LocalStorageService implements DataService {
  async load(): Promise<DB> {
    try {
      const txt = localStorage.getItem(KEY);
      if (txt) return normalize(JSON.parse(txt));
    } catch {
      /* corrupted -> reseed */
    }
    const seed = buildSeed();
    try {
      localStorage.setItem(KEY, JSON.stringify(seed));
    } catch {
      /* ignore */
    }
    return seed;
  }
  async save(db: DB): Promise<void> {
    localStorage.setItem(KEY, JSON.stringify(db)); // may throw QuotaExceededError -> handled by caller
  }
  async reset(): Promise<DB> {
    const seed = buildSeed();
    localStorage.setItem(KEY, JSON.stringify(seed));
    return seed;
  }
  exportJSON(db: DB): string {
    return JSON.stringify({ ...db, exportedAt: new Date().toISOString() }, null, 2);
  }
  importJSON(json: string): DB {
    const data = JSON.parse(json);
    if (!data || typeof data !== "object" || !Array.isArray(data.titles) || !Array.isArray(data.categories)) {
      throw new Error("Invalid backup file: missing titles or categories.");
    }
    return normalize(data);
  }
}

export const dataService: DataService = new LocalStorageService();
export const STORAGE_KEY = KEY;
