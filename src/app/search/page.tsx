"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useDB } from "@/lib/store";
import Catalog from "@/components/site/Catalog";

function Results() {
  const db = useDB();
  const q = useSearchParams().get("q") ?? "";
  if (!db) return <div className="skeleton h-64 rounded-2xl" />;
  return (
    <>
      <h1 className="mb-5 text-2xl font-black sm:text-3xl">Search results for “{q}”</h1>
      <Catalog key={q} titles={db.titles} opts={db.filters} initialQ={q} />
    </>
  );
}

export default function SearchPage() {
  return (
    <div className="page-pad pt-8 sm:pt-10">
      <Suspense fallback={<div className="skeleton h-64 rounded-2xl" />}>
        <Results />
      </Suspense>
    </div>
  );
}
