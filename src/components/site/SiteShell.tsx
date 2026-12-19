"use client";
import { useEffect, useMemo, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useDB } from "@/lib/store";
import { categoryTrail } from "@/lib/utils";
import { findCategory } from "@/lib/queries";
import Navbar from "./Navbar";
import Drawer from "./Drawer";
import Footer from "./Footer";

export default function SiteShell({ children }: { children: ReactNode }) {
  const db = useDB();
  const pathname = usePathname() || "/";
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const drawerOpen = drawerPath === pathname; // auto-closes on navigation
  const isAdmin = pathname.startsWith("/admin");

  const theme = useMemo(() => {
    if (!db) return { accent: "#e50914", bg: "#0a0a0f", trail: [] as string[] };
    let catId = "";
    const m = pathname.match(/^\/c\/([^/]+)/);
    if (m) catId = findCategory(db, decodeURIComponent(m[1]))?.id ?? "";
    const t = pathname.match(/^\/title\/([^/]+)/);
    if (t) {
      const title = db.titles.find((x) => x.id === decodeURIComponent(t[1]));
      if (title) catId = title.sub || title.category;
    }
    const trail = catId ? categoryTrail(db.categories, catId) : [];
    const cat = trail[trail.length - 1];
    return {
      accent: cat?.accentColor ?? db.settings.accentColor,
      bg: cat?.pageBgColor ?? db.settings.pageBgColor,
      trail: trail.map((c) => c.id),
      catName: cat?.name,
    };
  }, [db, pathname]);

  // document title / favicon / meta description driven by settings
  useEffect(() => {
    if (!db) return;
    const s = db.settings;
    if (isAdmin) { document.title = `Admin • ${s.siteName}`; }
    else {
      const m = pathname.match(/^\/title\/([^/]+)/);
      const tt = m ? db.titles.find((x) => x.id === decodeURIComponent(m[1])) : null;
      const pm = pathname.match(/^\/p\/([^/]+)/);
      const pg = pm ? db.pages.find((x) => x.slug === decodeURIComponent(pm[1])) : null;
      document.title = tt ? `${tt.title} (${tt.year}) • ${s.siteName}` : pg ? `${pg.title} • ${s.siteName}` : theme.catName && pathname.startsWith("/c/") ? `${theme.catName} • ${s.siteName}` : s.seoTitle || s.siteName;
      let md = document.querySelector('meta[name="description"]');
      if (!md) { md = document.createElement("meta"); md.setAttribute("name", "description"); document.head.appendChild(md); }
      md.setAttribute("content", tt ? tt.description.slice(0, 160) : s.seoDescription);
    }
    if (s.favicon) {
      let l = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
      if (!l) { l = document.createElement("link"); l.rel = "icon"; document.head.appendChild(l); }
      if (l.getAttribute("href") !== s.favicon) l.setAttribute("href", s.favicon);
    }
  }, [db, pathname, isAdmin, theme.catName]);

  useEffect(() => { window.scrollTo({ top: 0 }); }, [pathname]);

  if (isAdmin) return <>{children}</>;

  if (!db) {
    return (
      <div className="site-bg grid place-items-center" aria-busy="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/logo/logo.svg" alt="Loading" className="h-9 w-auto animate-pulse" />
      </div>
    );
  }

  const style = {
    "--accent": theme.accent,
    "--bg": theme.bg,
    "--hero-h": db.settings.heroHeightVh,
  } as CSSProperties;

  return (
    <div className="site-bg flex flex-col text-white" style={style}>
      <div className="site-glow" />
      <Navbar db={db} trail={theme.trail} onMenu={() => setDrawerPath(pathname)} />
      <Drawer db={db} open={drawerOpen} onClose={() => setDrawerPath(null)} trail={theme.trail} />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer db={db} />
    </div>
  );
}
