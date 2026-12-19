"use client";
import { useDB, useWatchlist } from "@/lib/store";
import { TitleGrid } from "@/components/site/Catalog";

export default function WatchlistPage() {
  const db = useDB();
  const { list } = useWatchlist();
  if (!db) return <div className="skeleton h-64" />;
  const titles = db.titles.filter((t) => list.includes(t.id));
  return (
    <div className="page-pad pt-8 sm:pt-10">
      <h1 className="mb-5 text-2xl font-black sm:text-3xl">My List <span className="text-base font-medium text-white/45">({titles.length})</span></h1>
      <TitleGrid titles={titles} empty="Your list is empty. Tap “+ Watchlist” on any title to save it here." />
    </div>
  );
}
