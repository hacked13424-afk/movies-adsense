"use client";
import Link from "next/link";
import type { Title } from "@/lib/types";
import { qualityBadge } from "@/lib/utils";
import { useDB } from "@/lib/store";
import Img from "./Img";
import { PlayIcon, StarIcon } from "./icons";

export default function TitleCard({ t, index = 0 }: { t: Title; index?: number }) {
  const db = useDB();
  const aspect = (db?.settings.posterAspect || "2/3").replace("/", " / ");
  const fit = t.posterFit === "contain" ? "contain" : db?.settings.posterFit || "cover";
  const badge = qualityBadge(t.quality);
  const sub = db?.categories.find((c) => c.id === (t.sub || t.category))?.name;
  return (
    <Link href={`/title/${t.id}`} className="card-lift group relative block rounded-xl fade-in" style={{ animationDelay: `${Math.min(index, 14) * 35}ms` }} aria-label={t.title}>
      <div className="relative overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10" style={{ aspectRatio: aspect }}>
        <Img src={t.poster} alt={`${t.title} poster`} fit={fit} className="transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute left-2 top-2 flex gap-1">
          {badge && <span className="rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-bold backdrop-blur">{badge}</span>}
          {t.status !== "Released" && <span className="accent-bg rounded px-1.5 py-0.5 text-[10px] font-bold">{t.status}</span>}
        </div>
        <span className="absolute right-2 top-2 inline-flex items-center gap-0.5 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-amber-300 backdrop-blur"><StarIcon width={10} height={10} />{t.rating.toFixed(1)}</span>
        <div className="card-overlay absolute inset-0 flex flex-col justify-end gap-2 p-3" style={{ background: "linear-gradient(to top, rgba(0,0,0,.92) 5%, rgba(0,0,0,.5) 50%, rgba(0,0,0,.15))" }}>
          <span className="hover-only accent-bg mb-auto mt-auto grid h-11 w-11 place-items-center self-center rounded-full shadow-lg"><PlayIcon width={18} height={18} /></span>
          <div className="flex flex-wrap gap-1">
            {t.quality.slice(-2).map((q) => <span key={q} className="rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-semibold">{q}</span>)}
            {t.languages[0] && <span className="rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-semibold">{t.languages[0]}</span>}
          </div>
          <p className="text-[11px] font-medium text-white/80">{t.year} · {t.ageRating}</p>
        </div>
      </div>
      <h3 className="mt-2 truncate text-[13px] font-semibold text-white/90 sm:text-sm">{t.title}</h3>
      <p className="truncate text-[11px] text-white/45 sm:text-xs">{sub} · {t.year}</p>
    </Link>
  );
}
