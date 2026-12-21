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
    settings: {
      ...defaultSettings,
      ...(raw.settings ?? {}),
      social: { ...defaultSettings.social, ...(raw.settings?.social ?? {}) },
    },
    filters: { ...defaultFilters, ...(raw.filters ?? {}) },
    categories: raw.categories ?? seed.categories,
    titles: raw.titles ?? seed.titles,
    slides: raw.slides ?? seed.slides,
    pages: raw.pages ?? seed.pages,
  };
}

class NeonApiService implements DataService {
  async load(): Promise<DB> {
    try {
      const res = await fetch("/api/db", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as Partial<DB>;
      const normalized = normalize(data);
      try {
        localStorage.setItem(KEY, JSON.stringify(normalized));
      } catch {
        /* ignore cache error */
      }
      return normalized;
    } catch {
      try {
        const txt = localStorage.getItem(KEY);
        if (txt) return normalize(JSON.parse(txt));
      } catch {
        /* ignore */
      }
      return buildSeed();
    }
  }

  async save(db: DB): Promise<void> {
    const res = await fetch("/api/db", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(db),
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => "Save failed");
      throw new Error(errText || "Failed to save to Neon database.");
    }
    try {
      localStorage.setItem(KEY, JSON.stringify(db));
    } catch {
      /* ignore cache error */
    }
  }

  async reset(): Promise<DB> {
    const res = await fetch("/api/db", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "reset" }),
    });
    if (!res.ok) throw new Error("Failed to reset Neon database.");
    const seed = normalize((await res.json()) as Partial<DB>);
    try {
      localStorage.setItem(KEY, JSON.stringify(seed));
    } catch {
      /* ignore */
    }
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

export const dataService: DataService = new NeonApiService();
export const STORAGE_KEY = KEY;