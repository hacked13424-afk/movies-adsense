"use client";
import Link from "next/link";
import { useDB } from "@/lib/store";
import { applyFilters, byOrder, emptyFilters, fallbackSlides, slidesFor, drawerCategories, titlesInCategory } from "@/lib/queries";
import Hero from "@/components/site/Hero";
import Row, { rowItem } from "@/components/site/Row";
import TitleCard from "@/components/site/TitleCard";

export default function HomePage() {
  const db = useDB();
  if (!db) return <div className="skeleton hero" />;
  let slides = slidesFor(db, "home");
  if (!slides.length) slides = fallbackSlides(db.titles, "home");
  const cats = drawerCategories(db);
  const trending = applyFilters(db.titles, { ...emptyFilters, sort: "trending" }).slice(0, 16);
  const upcoming = db.titles.filter((t) => t.status === "Upcoming").slice(0, 16);
  const topRated = applyFilters(db.titles, { ...emptyFilters, sort: "rating" }).slice(0, 16);

  return (
    <>
      <Hero key="home" slides={slides} settings={db.settings} />

      <section className="page-pad -mt-6 sm:-mt-10 relative z-10">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-8">
          {cats.slice(0, 8).sort(byOrder).map((c) => (
            <Link
              key={c.id}
              href={`/c/${c.slug}`}
              className="card-lift relative flex h-16 items-center overflow-hidden rounded-xl border border-white/10 px-4 text-sm font-bold sm:h-20"
              style={{ background: `linear-gradient(135deg, ${c.accentColor}cc 0%, ${c.pageBgColor} 85%)` }}
            >
              <span className="relative z-10 drop-shadow">{c.name}</span>
              <span className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-white/10 blur-xl" />
            </Link>
          ))}
        </div>
      </section>

      <Row title="Trending Now">
        {trending.map((t, i) => <div key={t.id} className={rowItem}><TitleCard t={t} index={i} /></div>)}
      </Row>
      {upcoming.length > 0 && (
        <Row title="Upcoming Releases">
          {upcoming.map((t, i) => <div key={t.id} className={rowItem}><TitleCard t={t} index={i} /></div>)}
        </Row>
      )}
      {cats.map((c) => {
        const list = applyFilters(titlesInCategory(db, c), emptyFilters).slice(0, 14);
        if (!list.length) return null;
        return (
          <Row key={c.id} title={`Latest in ${c.name}`} href={`/c/${c.slug}`} accent={c.accentColor}>
            {list.map((t, i) => <div key={t.id} className={rowItem}><TitleCard t={t} index={i} /></div>)}
          </Row>
        );
      })}
      <Row title="Top Rated">
        {topRated.map((t, i) => <div key={t.id} className={rowItem}><TitleCard t={t} index={i} /></div>)}
      </Row>
    </>
  );
}
