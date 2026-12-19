"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useDB } from "@/lib/store";
import { sanitizeHtml } from "@/lib/utils";
import Img from "@/components/site/Img";

export default function CustomPageView() {
  const db = useDB();
  const params = useParams<{ slug: string }>();
  if (!db) return <div className="skeleton h-[50vh]" />;
  const p = db.pages.find((x) => x.slug === decodeURIComponent(params.slug));
  if (!p) {
    return (
      <div className="page-pad py-32 text-center">
        <h1 className="text-3xl font-black">Page not found</h1>
        <Link href="/" className="accent-bg mt-6 inline-block rounded-lg px-6 py-3 font-bold">Back to Home</Link>
      </div>
    );
  }
  return (
    <>
      {p.banner && (
        <section className="relative h-[34vh] min-h-[220px] w-full overflow-hidden sm:h-[42vh]">
          <Img src={p.banner} kind="banner" fit={p.bannerFit} eager />
          <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, var(--bg) 3%, rgba(0,0,0,.35) 70%)" }} />
        </section>
      )}
      <article className={`page-pad relative z-10 mx-auto max-w-4xl pb-10 ${p.banner ? "-mt-16" : "pt-12"}`}>
        <h1 className="text-4xl font-black tracking-tight sm:text-5xl">{p.title}</h1>
        <div className="rich glass mt-6 rounded-2xl p-5 sm:p-8" dangerouslySetInnerHTML={{ __html: sanitizeHtml(p.content) }} />
      </article>
    </>
  );
}
