"use client";
import { useRef } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "./icons";

export default function Row({ title, href, children, accent }: { title: string; href?: string; children: ReactNode; accent?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.85, behavior: "smooth" });
  return (
    <section className="page-pad mt-8 sm:mt-10">
      <div className="mb-3 flex items-end justify-between gap-3">
        <h2 className="flex items-center gap-2.5 text-lg font-bold tracking-tight sm:text-xl">
          <span className="h-5 w-1 rounded-full accent-bg" style={accent ? { background: accent } : undefined} />
          {title}
        </h2>
        {href && <Link href={href} className="shrink-0 text-xs font-semibold text-white/55 transition hover:text-white sm:text-sm">See all →</Link>}
      </div>
      <div className="group/row relative -mx-4 md:-mx-8 2xl:-mx-14">
        <div ref={ref} className="no-scrollbar flex snap-x gap-3 overflow-x-auto px-4 pb-6 pt-2 sm:gap-4 md:px-8 2xl:px-14">
          {children}
        </div>
        <button onClick={() => scroll(-1)} aria-label="Scroll left" className="glass absolute left-2 top-[40%] z-10 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full opacity-0 transition group-hover/row:opacity-100 lg:grid"><ChevronLeft /></button>
        <button onClick={() => scroll(1)} aria-label="Scroll right" className="glass absolute right-2 top-[40%] z-10 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full opacity-0 transition group-hover/row:opacity-100 lg:grid"><ChevronRight /></button>
      </div>
    </section>
  );
}

export const rowItem = "w-[38vw] max-w-[190px] shrink-0 snap-start sm:w-[170px] lg:w-[190px] 2xl:w-[220px]";
