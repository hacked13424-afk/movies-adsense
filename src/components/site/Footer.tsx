import Link from "next/link";
import type { DB } from "@/lib/types";
import { byOrder, navbarCategories } from "@/lib/queries";
import Logo from "./Logo";

export default function Footer({ db }: { db: DB }) {
  const s = db.settings;
  const pages = db.pages.filter((p) => p.showInFooter).sort(byOrder);
  const cats = navbarCategories(db).slice(0, 8);
  const socials = Object.entries(s.social).filter(([, v]) => v);
  const h = "mb-3 text-xs font-bold uppercase tracking-widest text-white/40";
  const l = "block py-1 text-sm text-white/65 transition hover:text-white";
  return (
    <footer className="relative z-10 mt-16 border-t border-white/10 bg-black/30 backdrop-blur">
      <div className="page-pad grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo settings={s} />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">{s.footerText}</p>
        </div>
        <div>
          <p className={h}>Browse</p>
          {cats.map((c) => <Link key={c.id} href={`/c/${c.slug}`} className={l}>{c.name}</Link>)}
        </div>
        <div>
          <p className={h}>Pages</p>
          {pages.length === 0 && <p className="text-sm text-white/40">—</p>}
          {pages.map((p) => <Link key={p.id} href={`/p/${p.slug}`} className={l}>{p.title}</Link>)}
        </div>
        <div>
          <p className={h}>Contact</p>
          {s.contactEmail && <a href={`mailto:${s.contactEmail}`} className={l}>{s.contactEmail}</a>}
          {s.contactPhone && <a href={`tel:${s.contactPhone.replace(/\s/g, "")}`} className={l}>{s.contactPhone}</a>}
          <div className="mt-3 flex flex-wrap gap-2">
            {socials.map(([k, v]) => (
              <a key={k} href={v} target="_blank" rel="noopener noreferrer" className="glass rounded-full px-3 py-1.5 text-xs font-medium capitalize text-white/75 transition hover:bg-white/15 hover:text-white">{k}</a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 py-4 text-center text-xs text-white/35">© {new Date().getFullYear()} {s.siteName}</div>
    </footer>
  );
}
