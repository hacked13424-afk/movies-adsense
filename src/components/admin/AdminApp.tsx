"use client";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useDB } from "@/lib/store";
import { isLoggedIn, login, logout } from "@/lib/services/auth";
import { CloseIcon, MenuIcon } from "@/components/site/icons";
import { Btn, inputCls } from "./ui";
import Dashboard from "./sections/Dashboard";
import SettingsSection from "./sections/SettingsSection";
import SlidesSection from "./sections/SlidesSection";
import CategoriesSection from "./sections/CategoriesSection";
import TitlesSection from "./sections/TitlesSection";
import FiltersSection from "./sections/FiltersSection";
import PagesSection from "./sections/PagesSection";
import SecuritySection from "./sections/SecuritySection";

const NAV: { id: string; label: string; icon: string }[] = [
  { id: "dashboard", label: "Dashboard", icon: "▦" },
  { id: "settings", label: "Site Settings", icon: "⚙" },
  { id: "slides", label: "Hero Slideshow", icon: "▶" },
  { id: "categories", label: "Categories", icon: "☰" },
  { id: "titles", label: "Titles / Content", icon: "🎬" },
  { id: "filters", label: "Filter Options", icon: "⧩" },
  { id: "pages", label: "Custom Pages", icon: "📄" },
  { id: "security", label: "Security", icon: "🔒" },
];

function Login({ onDone }: { onDone: () => void }) {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    if (await login(u, p)) onDone();
    else setErr("Invalid username or password.");
    setBusy(false);
  };
  return (
    <div className="grid min-h-dvh place-items-center bg-[radial-gradient(ellipse_at_top,#2a0a10,#07070a_65%)] p-4">
      <form onSubmit={submit} className="glass-dark fade-in w-full max-w-sm rounded-2xl border border-white/10 p-6 shadow-2xl sm:p-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/logo/logo.svg" alt="" className="mb-6 h-8 w-auto" />
        <h1 className="text-2xl font-black">Admin Panel</h1>
        <p className="mb-6 mt-1 text-sm text-white/50">Sign in to manage your site.</p>
        <label className="mb-1.5 block text-xs font-semibold text-white/65">Username</label>
        <input value={u} onChange={(e) => setU(e.target.value)} autoComplete="username" className={inputCls} autoFocus />
        <label className="mb-1.5 mt-4 block text-xs font-semibold text-white/65">Password</label>
        <input type="password" value={p} onChange={(e) => setP(e.target.value)} autoComplete="current-password" className={inputCls} />
        {err && <p className="mt-3 text-sm text-red-300">{err}</p>}
        <Btn variant="primary" type="submit" className="mt-6 w-full !py-3" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</Btn>
        <p className="mt-4 text-center text-[11px] text-white/30">Demo login: admin / admin123 — change it in Security.</p>
      </form>
    </div>
  );
}

export default function AdminApp() {
  const db = useDB();
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [section, setSection] = useState("dashboard");
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAuthed(isLoggedIn()), 0);
    return () => clearTimeout(t);
  }, []);

  if (authed === null || !db) return <div className="grid min-h-dvh place-items-center bg-[#07070a] text-white/40">Loading…</div>;
  if (!authed) return <Login onDone={() => setAuthed(true)} />;

  const go = (id: string) => { setSection(id); setMenu(false); window.scrollTo({ top: 0 }); };
  const body: Record<string, ReactNode> = {
    dashboard: <Dashboard db={db} go={go} />,
    settings: <SettingsSection db={db} />,
    slides: <SlidesSection db={db} />,
    categories: <CategoriesSection db={db} />,
    titles: <TitlesSection db={db} />,
    filters: <FiltersSection db={db} />,
    pages: <PagesSection db={db} />,
    security: <SecuritySection db={db} onLogout={() => { logout(); setAuthed(false); }} />,
  };

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center gap-2 border-b border-white/10 px-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/logo/logo-mark.svg" alt="" className="h-7 w-7" />
        <div className="min-w-0 leading-tight"><p className="truncate text-sm font-bold">{db.settings.siteName}</p><p className="text-[10px] uppercase tracking-widest text-white/40">Admin</p></div>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {NAV.map((n) => (
          <button key={n.id} onClick={() => go(n.id)} className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${section === n.id ? "bg-[#e50914] text-white shadow-lg shadow-red-900/30" : "text-white/65 hover:bg-white/8 hover:text-white"}`}>
            <span className="w-5 text-center">{n.icon}</span>{n.label}
          </button>
        ))}
      </nav>
      <div className="space-y-2 border-t border-white/10 p-3">
        <a href="/" target="_blank" rel="noopener" className="block rounded-xl px-3.5 py-2 text-sm text-white/60 hover:bg-white/8 hover:text-white">↗ View website</a>
        <button onClick={() => { logout(); setAuthed(false); }} className="w-full rounded-xl px-3.5 py-2 text-left text-sm text-red-300 hover:bg-red-500/10">⎋ Log out</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-dvh bg-[#08080c] text-white">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-white/10 bg-[#0d0d13] lg:block">{sidebar}</aside>
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-white/10 bg-[#0d0d13]/95 px-4 backdrop-blur lg:hidden">
        <button onClick={() => setMenu(true)} aria-label="Open admin menu" className="grid h-10 w-10 place-items-center rounded-lg border border-white/10"><MenuIcon /></button>
        <span className="text-sm font-bold">{NAV.find((n) => n.id === section)?.label}</span>
        <span className="w-10" />
      </div>
      {menu && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/70" onClick={() => setMenu(false)} />
          <div className="fade-in absolute inset-y-0 left-0 w-72 max-w-[85vw] border-r border-white/10 bg-[#0d0d13]">
            <button onClick={() => setMenu(false)} aria-label="Close" className="absolute right-3 top-4 z-10 grid h-8 w-8 place-items-center rounded-lg bg-white/10"><CloseIcon width={16} height={16} /></button>
            {sidebar}
          </div>
        </div>
      )}
      <main className="min-w-0 px-4 py-6 sm:px-6 lg:ml-64 lg:px-8 lg:py-8 2xl:px-12">
        <div className="mx-auto w-full max-w-[1500px]" key={section}>{body[section]}</div>
      </main>
    </div>
  );
}
