import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { appState } from "@/db/schema";
import { buildSeed, defaultFilters, defaultSettings, DB_VERSION } from "@/lib/seed";
import type { DB } from "@/lib/types";

const STATE_ID = "main";

function normalizeDB(raw: Partial<DB> | null | undefined): DB {
  const seed = buildSeed();
  const r = raw ?? {};
  return {
    version: DB_VERSION,
    settings: {
      ...defaultSettings,
      ...(r.settings ?? {}),
      social: { ...defaultSettings.social, ...(r.settings?.social ?? {}) },
    },
    filters: { ...defaultFilters, ...(r.filters ?? {}) },
    categories: Array.isArray(r.categories) ? r.categories : seed.categories,
    titles: Array.isArray(r.titles) ? r.titles : seed.titles,
    slides: Array.isArray(r.slides) ? r.slides : seed.slides,
    pages: Array.isArray(r.pages) ? r.pages : seed.pages,
  };
}

export async function GET() {
  try {
    const rows = await db.select().from(appState).where(eq(appState.id, STATE_ID)).limit(1);
    if (rows.length === 0) {
      const seed = buildSeed();
      return NextResponse.json(seed);
    }
    return NextResponse.json(normalizeDB(rows[0].data));
  } catch (err) {
    console.error("GET /api/db error:", err);
    return NextResponse.json({ error: "Failed to load database from Neon." }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const body = (await req.json()) as Partial<DB>;
    if (!body || !Array.isArray(body.titles) || !Array.isArray(body.categories)) {
      return NextResponse.json({ error: "Invalid DB payload." }, { status: 400 });
    }

    const normalized = normalizeDB(body);
    await db
      .insert(appState)
      .values({ id: STATE_ID, data: normalized, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: appState.id,
        set: { data: normalized, updatedAt: new Date() },
      });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("PUT /api/db error:", err);
    return NextResponse.json({ error: "Failed to save database to Neon." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => ({}))) as { action?: string };
    if (body.action !== "reset") {
      return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
    }

    const seed = buildSeed();
    await db
      .insert(appState)
      .values({ id: STATE_ID, data: seed, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: appState.id,
        set: { data: seed, updatedAt: new Date() },
      });

    return NextResponse.json(seed);
  } catch (err) {
    console.error("POST /api/db error:", err);
    return NextResponse.json({ error: "Failed to reset database." }, { status: 500 });
  }
}