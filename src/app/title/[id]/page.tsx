"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useDB, useWatchlist } from "@/lib/store";
import { categoryTrail, embedInfo, isExternal, qualityBadge } from "@/lib/utils";
import { relatedTitles } from "@/lib/queries";
import Img from "@/components/site/Img";
import Row, { rowItem } from "@/components/site/Row";
import TitleCard from "@/components/site/TitleCard";
import { CheckIcon, CloseIcon, ExternalIcon, PlayIcon, PlusIcon, ShareIcon, StarIcon } from "@/components/site/icons";
import { toast } from "@/components/Toast";

export default function TitlePage() {
  const db = useDB();
  const params = useParams<{ id: string }>();
  const { list, toggle } = useWatchlist();
  const [vid, setVid] = useState(0);
  const [light, setLight] = useState<string | null>(null);
  if (!db) return <div className="skeleton h-[60vh]" />;
  const t = db.titles.find((x) => x.id === decodeURIComponent(params.id));
  if (!t) {
    return (
      <div className="page-pad py-32 text-center">
        <h1 className="text-3xl font-black">Title not found</h1>
        <Link href="/" className="accent-bg mt-6 inline-block rounded-lg px-6 py-3 font-bold">Back to Home</Link>
      </div>
    );
  }
  const trail = categoryTrail(db.categories, t.sub || t.category);
  const related = relatedTitles(db, t);
  const inList = list.includes(t.id);
  const badge = qualityBadge(t.quality);
  const aspect = db.settings.posterAspect.replace("/", " / ");
  const video = t.videos[Math.min(vid, t.videos.length - 1)];
  const emb = video ? embedInfo(video.url) : null;
  const main = t.links[0];

  const share = async () => {
    const url = location.href;
    try {
      if (navigator.share) await navigator.share({ title: t.title, url });
      else { await navigator.clipboard.writeText(url); toast("Link copied to clipboard"); }
    } catch { /* cancelled */ }
  };

  const details: [string, string][] = [
    ["Release date", t.releaseDate],
    ["Original language", t.language],
    ["Dubbed / audio", t.languages.join(", ")],
    ["Quality", t.quality.join(", ")],
    ["Status", t.status],
    ["Duration", t.episodes ? `${t.duration} · ${t.episodes}` : t.duration],
    ["Age rating", t.ageRating],
    ["Director", t.director],
  ];

  return (
    <>
      <section className="relative h-[42vh] min-h-[280px] w-full overflow-hidden sm:h-[52vh] lg:h-[62vh]">
        <Img src={t.banner} kind="banner" eager style={{ objectPosition: "center 30%" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(0,0,0,.6), transparent 60%)" }} />
        <div className="absolute inset-x-0 bottom-0 h-3/4" style={{ background: "linear-gradient(0deg, var(--bg) 2%, color-mix(in srgb, var(--bg) 60%, transparent) 50%, transparent)" }} />
        {t.videos[0] && (
          <a href="#trailer" className="glass absolute right-4 top-1/2 hidden -translate-y-1/2 items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:bg-white/20 md:inline-flex 2xl:right-14"><PlayIcon width={16} height={16} /> Watch Trailer</a>
        )}
      </section>

      <div className="page-pad relative z-10 -mt-28 grid gap-6 sm:-mt-40 lg:grid-cols-[minmax(220px,300px)_1fr] lg:gap-10">
        <div className="mx-auto w-40 sm:w-56 lg:mx-0 lg:w-full">
          <div className="overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15" style={{ aspectRatio: aspect }}>
            <Img src={t.poster} alt={`${t.title} poster`} fit={t.posterFit === "contain" ? "contain" : db.settings.posterFit} eager />
          </div>
        </div>

        <div className="min-w-0">
          <nav className="mb-2 flex flex-wrap items-center gap-1.5 text-xs text-white/50">
            <Link href="/" className="hover:text-white">Home</Link>
            {trail.map((c) => <span key={c.id} className="flex items-center gap-1.5"><span>/</span><Link href={`/c/${c.slug}`} className="hover:text-white">{c.name}</Link></span>)}
          </nav>
          <h1 className="text-[clamp(1.9rem,5vw,3.6rem)] font-black uppercase leading-none tracking-tight">{t.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-white/85">
            <span className="inline-flex items-center gap-1 text-amber-300"><StarIcon width={16} height={16} /> {t.rating.toFixed(1)}<span className="text-[10px] text-white/50">IMDb</span></span>
            <span>{t.year}</span>
            <span>{t.episodes || t.duration}</span>
            {badge && <span className="rounded border border-white/40 px-1.5 py-px text-[11px] font-bold">{badge}</span>}
            {t.quality.map((q) => <span key={q} className="rounded bg-white/12 px-1.5 py-px text-[11px] font-bold">{q}</span>)}
            <span className="rounded bg-white/15 px-1.5 py-px text-[11px] font-bold">{t.ageRating}</span>
            <span className="accent-bg rounded px-2 py-px text-[11px] font-bold">{t.status}</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {t.genres.map((g) => <span key={g} className="glass rounded-full px-3 py-1 text-xs font-medium">{g}</span>)}
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {main ? (
              <a href={main.url} {...(isExternal(main.url) ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-black transition hover:bg-white/85"><PlayIcon width={18} height={18} /> {main.label}</a>
            ) : t.videos[0] ? (
              <a href="#trailer" className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-black"><PlayIcon width={18} height={18} /> Watch Trailer</a>
            ) : null}
            <button onClick={() => { toggle(t.id); toast(inList ? "Removed from My List" : "Added to My List"); }} className="glass inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition hover:bg-white/20">
              {inList ? <CheckIcon width={18} height={18} /> : <PlusIcon width={18} height={18} />} Watchlist
            </button>
            <button onClick={share} className="glass inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition hover:bg-white/20"><ShareIcon width={17} height={17} /> Share</button>
          </div>

          <h2 className="mb-2 mt-8 text-lg font-bold">Synopsis</h2>
          <p className="max-w-3xl leading-relaxed text-white/75">{t.description}</p>

          <div className="mt-6 grid max-w-4xl grid-cols-1 gap-x-8 gap-y-3 min-[480px]:grid-cols-2">
            {details.filter(([, v]) => v).map(([k, v]) => (
              <div key={k} className="border-b border-white/8 pb-2">
                <dt className="text-[10px] font-bold uppercase tracking-widest text-white/40">{k}</dt>
                <dd className="mt-0.5 text-sm text-white/90">{v}</dd>
              </div>
            ))}
          </div>

          {t.cast.length > 0 && (
            <>
              <h2 className="mb-3 mt-8 text-lg font-bold">Cast & Crew</h2>
              <div className="flex flex-wrap gap-2.5">
                {t.cast.map((c) => (
                  <div key={c} className="glass flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4">
                    <span className="accent-bg grid h-8 w-8 place-items-center rounded-full text-xs font-bold">{c.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                    <span className="text-sm">{c}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {t.links.length > 0 && (
            <>
              <h2 className="mb-3 mt-8 text-lg font-bold">Watch & Download Links</h2>
              <div className="grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2 xl:grid-cols-3">
                {t.links.map((l) => (
                  <a key={l.id} href={l.url} {...(isExternal(l.url) ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="glass group flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-white/15">
                    <span className="truncate">{l.label}</span><ExternalIcon className="shrink-0 text-white/50 group-hover:text-white" width={16} height={16} />
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {video && emb && (
        <section id="trailer" className="page-pad mt-12 scroll-mt-24">
          <h2 className="mb-3 text-lg font-bold sm:text-xl">Trailer & Videos</h2>
          {t.videos.length > 1 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {t.videos.map((v, i) => <button key={v.id} onClick={() => setVid(i)} className={`rounded-full border px-4 py-1.5 text-xs font-semibold ${i === vid ? "accent-bg border-transparent" : "border-white/15 bg-white/5"}`}>{v.label}</button>)}
            </div>
          )}
          <div className="mx-auto aspect-video w-full max-w-6xl overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/10 lg:mx-0">
            {emb.kind === "video" ? (
              <video key={emb.src} src={emb.src} controls playsInline preload="metadata" poster={t.banner} className="h-full w-full bg-black object-contain" />
            ) : (
              <iframe key={emb.src} src={emb.src} title={video.label} className="h-full w-full" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen loading="lazy" />
            )}
          </div>
        </section>
      )}

      {t.gallery.length > 0 && (
        <section className="page-pad mt-12">
          <h2 className="mb-3 text-lg font-bold sm:text-xl">Gallery</h2>
          <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {t.gallery.map((g, i) => (
              <button key={g + i} onClick={() => setLight(g)} className="card-lift aspect-video overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10" aria-label={`Open image ${i + 1}`}>
                <Img src={g} kind="banner" />
              </button>
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <Row title="Related Titles">
          {related.map((r, i) => <div key={r.id} className={rowItem}><TitleCard t={r} index={i} /></div>)}
        </Row>
      )}

      {light && (
        <div className="fixed inset-0 z-[90] grid place-items-center bg-black/90 p-4 backdrop-blur-sm" onClick={() => setLight(null)}>
          <button className="glass absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full" aria-label="Close"><CloseIcon /></button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={light} alt="" className="max-h-[88vh] max-w-full rounded-xl object-contain shadow-2xl" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  );
}
