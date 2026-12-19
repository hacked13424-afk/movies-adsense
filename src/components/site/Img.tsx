"use client";
import { useState } from "react";
import type { CSSProperties } from "react";

/** <img> with automatic local-placeholder fallback. Always sized by its parent (never stretches: object-fit). */
export default function Img({ src, alt = "", fit = "cover", kind = "poster", className = "", style, eager }: {
  src: string; alt?: string; fit?: "cover" | "contain"; kind?: "poster" | "banner"; className?: string; style?: CSSProperties; eager?: boolean;
}) {
  const fallback = `/assets/${kind === "poster" ? "posters" : "banners"}/placeholder.svg`;
  const [failed, setFailed] = useState<string | null>(null);
  const bad = failed === src || !src;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={bad ? fallback : src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      onError={() => setFailed(src)}
      className={className}
      style={{ width: "100%", height: "100%", objectFit: fit, ...style }}
    />
  );
}
