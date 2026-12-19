"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Settings, Slide } from "@/lib/types";
import { isExternal } from "@/lib/utils";
import { useWatchlist } from "@/lib/store";
import { toast } from "@/components/Toast";
import Img from "./Img";
import { CheckIcon, ChevronLeft, ChevronRight, ExternalIcon, PlayIcon, PlusIcon, ShareIcon, StarIcon } from "./icons";

export default function Hero({ slides, settings }: { slides: Slide[]; settings: Settings }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const { list, toggle } = useWatchlist();
  const touch = useRef<number | null>(null);
  const n = slides.length;
  const cur = n ? idx % n : 0;

  useEffect(() => {
    if (paused || n < 2) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % n), Math.max(1500, settings.heroInterval || 3500));
    return () => clearInterval(t);
  }, [paused, n, settings.heroInterval]);

  if (!n) return null;
  const go = (d: number) => setIdx((cur + d + n) % n);

  const share = async (s: Slide) => {
    const url = s.titleId ? `${location.origin}/title/${s.titleId}` : location.href;
    try {
      if (navigator.share) await navigator.share({ title: s.title, text: s.description.slice(0, 100), url });
      else { await navigator.clipboard.writeText(url); toast("Link copied to clipboard"); }
    } catch { /* cancelled */ }
  };

  return (
    <section
      className="hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; setPaused(true); }}
      onTouchEnd={(e) => {
        if (touch.current !== null) { const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1); }
        touch.current = null; setPaused(false);
      }}
      style={slides[cur].heightVh ? ({ "--hero-h": slides[cur].heightVh } as React.CSSProperties) : undefined}
      aria-roledescription="carousel"
      aria-label="Featured titles"
    >
      {slides.map((s, i) => {
        const fit = s.fit || settings.heroFit;
        const inList = s.titleId && list.includes(s.titleId);
        const ext = !s.titleId && s.actionUrl && isExternal(s.actionUrl);
        const btnLabel = s.actionLabel || "Watch";
        return (
          <article key={s.id} className={`hero-slide ${i === cur ? "active" : ""}`} aria-hidden={i !== cur}>
            {fit === "contain" && <div className="absolute inset-0 scale-110 opacity-50 blur-2xl"><Img src={s.image} kind="banner" /></div>}
            <div className="hero-img absolute inset-0">
              <Img src={s.image} kind="banner" fit={fit} eager={i === 0} style={fit === "contain" ? { objectPosition: "right center" } : { objectPosition: "center 25%" }} />
            </div>
            {/* readability gradients (left + bottom) */}
            <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(0,0,0,.88) 0%, rgba(0,0,0,.6) 32%, rgba(0,0,0,.12) 68%, transparent 100%)" }} />
            <div className="absolute inset-x-0 bottom-0 h-3/5" style={{ background: "linear-gradient(0deg, var(--bg) 0%, color-mix(in srgb, var(--bg) 70%, transparent) 40%, transparent 100%)" }} />
            <div className="page-pad absolute inset-0 flex items-end pb-16 md:items-center md:pb-8">
              <div className="hero-content w-full max-w-2xl">
                {s.tag && (
                  <span className="mb-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider accent-bg">{s.tag}</span>
                )}
                <h2 className="text-[clamp(1.9rem,5.5vw,4.5rem)] font-black uppercase leading-[0.98] tracking-tight drop-shadow-xl">{s.title}</h2>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-semibold text-white/85 sm:text-sm">
                  {s.rating > 0 && <span className="inline-flex items-center gap-1 text-amber-300"><StarIcon width={15} height={15} />{Number(s.rating).toFixed(1)}<span className="ml-0.5 text-[10px] font-bold text-white/50">IMDb</span></span>}
                  {s.duration && <span>{s.duration}</span>}
                  {s.year > 0 && <span>{s.year}</span>}
                  {s.quality && <span className="rounded border border-white/40 px-1.5 py-px text-[11px] font-bold">{s.quality}</span>}
                  {s.ageRating && <span className="rounded bg-white/15 px-1.5 py-px text-[11px] font-bold">{s.ageRating}</span>}
                </div>
                <p className="mt-3 line-clamp-2 max-w-xl text-sm leading-relaxed text-white/75 sm:line-clamp-3 sm:text-base">{s.description}</p>
                {s.genres.length > 0 && (
                  <div className="mt-3 hidden flex-wrap gap-1.5 sm:flex">
                    {s.genres.map((g) => <span key={g} className="glass rounded-full px-3 py-1 text-xs font-medium text-white/85">{g}</span>)}
                  </div>
                )}
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {s.titleId ? (
                    <Link href={`/title/${s.titleId}`} className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-black transition hover:bg-white/85 sm:px-7 sm:py-3"><PlayIcon width={18} height={18} />{btnLabel}</Link>
                  ) : s.actionUrl ? (
                    <a href={s.actionUrl} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-black transition hover:bg-white/85 sm:px-7 sm:py-3">{ext ? <ExternalIcon width={17} height={17} /> : <PlayIcon width={18} height={18} />}{btnLabel}</a>
                  ) : null}
                  {s.titleId && (
                    <button onClick={() => { toggle(s.titleId); toast(inList ? "Removed from My List" : "Added to My List"); }} className="glass inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition hover:bg-white/20 sm:py-3">
                      {inList ? <CheckIcon width={18} height={18} /> : <PlusIcon width={18} height={18} />}<span className="hidden min-[400px]:inline">Watchlist</span>
                    </button>
                  )}
                  <button onClick={() => share(s)} className="glass inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition hover:bg-white/20 sm:py-3" aria-label="Share"><ShareIcon width={17} height={17} /><span className="hidden min-[400px]:inline">Share</span></button>
                </div>
              </div>
            </div>
          </article>
        );
      })}
      {n > 1 && (
        <>
          <button onClick={() => go(-1)} aria-label="Previous slide" className="glass absolute left-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full transition hover:bg-white/25 md:grid 2xl:left-6"><ChevronLeft /></button>
          <button onClick={() => go(1)} aria-label="Next slide" className="glass absolute right-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full transition hover:bg-white/25 md:grid 2xl:right-6"><ChevronRight /></button>
          <div className="absolute bottom-5 left-0 right-0 z-10 flex justify-center gap-2 md:bottom-7 md:left-auto md:right-8 md:justify-end 2xl:right-14">
            {slides.map((s, i) => (
              <button key={s.id} onClick={() => setIdx(i)} aria-label={`Go to slide ${i + 1}`} className={`h-1.5 rounded-full transition-all duration-500 ${i === cur ? "w-8 accent-bg" : "w-3 bg-white/35 hover:bg-white/60"}`} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
