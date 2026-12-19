"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useDB } from "@/lib/store";
import { byOrder, fallbackSlides, findCategory, slidesFor, titlesInCategory } from "@/lib/queries";
import Hero from "@/components/site/Hero";
import Catalog from "@/components/site/Catalog";

export default function CategoryPage() {
  const db = useDB();
  const params = useParams<{ slug: string }>();
  if (!db) return <div className="skeleton hero" />;
  const cat = findCategory(db, decodeURIComponent(params.slug));
  if (!cat) {
    return (
      <div className="page-pad py-32 text-center">
        <h1 className="text-3xl font-black">Category not found</h1>
        <Link href="/" className="accent-bg mt-6 inline-block rounded-lg px-6 py-3 font-bold">Back to Home</Link>
      </div>
    );
  }
  const parent = cat.parentId ? db.categories.find((c) => c.id === cat.parentId) : null;
  const main = parent ?? cat;
  const subs = db.categories.filter((c) => c.parentId === main.id).sort(byOrder);
  const titles = titlesInCategory(db, cat);

  let slides = slidesFor(db, cat.id);
  if (!slides.length && parent) slides = slidesFor(db, parent.id);
  if (!slides.length) slides = fallbackSlides(titles, cat.id);

  const pill = (active: boolean) =>
    `shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 ${active ? "accent-bg border-transparent text-white shadow-lg" : "border-white/12 bg-white/6 text-white/75 hover:-translate-y-0.5 hover:bg-white/14 hover:text-white"}`;

  return (
    <>
      <Hero key={cat.id} slides={slides} settings={db.settings} />
      <div className="page-pad relative z-10 -mt-4 sm:-mt-8">
        <nav className="mb-2 flex flex-wrap items-center gap-1.5 text-xs text-white/50" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-white">Home</Link>
          {parent && <><span>/</span><Link href={`/c/${parent.slug}`} className="hover:text-white">{parent.name}</Link></>}
          <span>/</span><span className="text-white/80">{cat.name}</span>
        </nav>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">{cat.name}</h1>
            {cat.description && <p className="mt-1 text-sm text-white/55">{cat.description}</p>}
          </div>
        </div>

        {subs.length > 0 && (
          <div className="mb-6">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-white/40">Browse by industry / sub-category</p>
            <div className="flex flex-wrap gap-2">
              <Link href={`/c/${main.slug}`} className={pill(cat.id === main.id)}>All {main.name}</Link>
              {subs.map((s) => (
                <Link key={s.id} href={`/c/${s.slug}`} className={pill(cat.id === s.id)}>
                  <span className="mr-2 inline-block h-2 w-2 rounded-full align-middle" style={{ background: s.accentColor }} />
                  {s.name}
                </Link>
              ))}
            </div>
          </div>
        )}
        <Catalog key={cat.id} titles={titles} opts={db.filters} />
      </div>
    </>
  );
}
