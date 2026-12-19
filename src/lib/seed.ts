import catalog from "@/data/catalog.json";
import type { Category, CustomPage, DB, Fit, FilterOptions, Settings, Slide, Title } from "./types";

export const DB_VERSION = 1;

export const defaultSettings: Settings = {
  siteName: "CineVerse",
  tagline: "Worldwide entertainment & media discovery",
  logo: "/assets/logo/logo.svg",
  logoHeight: 34,
  logoMaxWidth: 190,
  favicon: "/assets/icons/favicon.svg",
  contactEmail: "hello@cineverse.example",
  contactPhone: "+1 (555) 010-2030",
  social: {
    facebook: "https://facebook.com",
    twitter: "https://x.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    telegram: "https://t.me",
  },
  footerText: "© CineVerse. All titles shown are fictional demo content. Discover movies, series, anime, cartoons & dramas from around the world.",
  seoTitle: "CineVerse — Movies, Webseries, Anime, Cartoons & Dramas",
  seoDescription: "Discover trending movies, webseries, cartoons, anime and dramas from Hollywood, Bollywood, Pollywood, Lollywood and beyond.",
  accentColor: "#e50914",
  pageBgColor: "#0a0a0f",
  posterFit: "cover",
  posterAspect: "2/3",
  heroHeightVh: 82,
  heroFit: "cover",
  heroInterval: 3500,
};

export const defaultFilters: FilterOptions = {
  years: Array.from({ length: 19 }, (_, i) => String(2027 - i)),
  genres: ["Action", "Adventure", "Comedy", "Crime", "Documentary", "Drama", "Family", "Fantasy", "Historical", "Horror", "Musical", "Mystery", "Romance", "Sci-Fi", "Slice of Life", "Supernatural", "Thriller", "War"],
  qualities: ["480p", "720p", "1080p", "4K"],
  languages: ["Hindi", "Urdu", "Punjabi", "English", "Dual Audio"],
  statuses: ["Released", "Ongoing", "Upcoming"],
  ageRatings: ["U", "U/A 7+", "U/A 13+", "U/A 16+", "A"],
};

type Raw = (typeof catalog.titles)[number];

function buildTitle(r: Raw, i: number): Title {
  const id = r.id;
  return {
    id,
    title: r.title,
    category: r.category,
    sub: r.sub,
    genres: r.genres,
    year: r.year,
    quality: r.quality,
    languages: r.languages,
    language: r.language,
    status: r.status,
    rating: r.rating,
    duration: r.duration,
    episodes: r.episodes,
    releaseDate: r.releaseDate,
    ageRating: r.ageRating,
    description: r.description,
    cast: r.cast,
    director: r.director,
    poster: `/assets/posters/${id}.svg`,
    banner: `/assets/banners/${id}.svg`,
    gallery: [`/assets/gallery/${id}-1.svg`, `/assets/gallery/${id}-2.svg`],
    videos: [{ id: `v_${id}`, label: "Official Trailer", url: "https://www.w3schools.com/html/mov_bbb.mp4" }],
    links: [
      { id: `l1_${id}`, label: "Watch Now", url: `https://example.com/watch/${id}` },
      { id: `l2_${id}`, label: "Mirror 1", url: `https://example.com/mirror1/${id}` },
      ...(r.quality.includes("720p") ? [{ id: `l3_${id}`, label: "720p Download", url: `https://example.com/dl/${id}-720p` }] : []),
      ...(r.quality.includes("1080p") ? [{ id: `l4_${id}`, label: "1080p Download", url: `https://example.com/dl/${id}-1080p` }] : []),
    ],
    trending: r.trending,
    views: r.views,
    posterFit: "cover" as Fit,
    createdAt: new Date(Date.UTC(2025, 0, 1) + i * 86400000 * 3).toISOString(),
  };
}

function buildSlides(titles: Title[], cats: Category[]): Slide[] {
  const slides: Slide[] = [];
  const mk = (t: Title, target: string, tag: string, order: number): Slide => ({
    id: `s_${target}_${t.id}`,
    target,
    title: t.title,
    description: t.description,
    image: t.banner,
    fit: "cover",
    heightVh: 0,
    tag,
    rating: t.rating,
    duration: t.episodes || t.duration,
    year: t.year,
    quality: t.quality.includes("4K") ? "4K" : "HD",
    ageRating: t.ageRating,
    genres: t.genres,
    titleId: t.id,
    actionLabel: "Watch",
    actionUrl: "",
    active: true,
    order,
  });
  const homePicks = ["neon-horizon", "sher-e-mumbai", "dragon-ember-academy", "saaya-e-dil", "dark-meridian", "moonlight-zoo"];
  homePicks.forEach((id, i) => {
    const t = titles.find((x) => x.id === id);
    if (t) slides.push(mk(t, "home", i === 0 ? "#1 Trending" : t.status === "Upcoming" ? "Upcoming" : "Trending Now", i));
  });
  cats.filter((c) => !c.parentId).forEach((c) => {
    const pool = titles.filter((t) => t.category === c.id).sort((a, b) => Number(b.trending) - Number(a.trending) || b.views - a.views).slice(0, 3);
    pool.forEach((t, i) => slides.push(mk(t, c.id, i === 0 ? "Featured" : t.status === "Upcoming" ? "Upcoming" : "Trending", i)));
  });
  return slides;
}

const page = (o: Partial<CustomPage> & Pick<CustomPage, "slug" | "title" | "content">, order: number): CustomPage => ({
  id: `p_${o.slug}`,
  banner: "/assets/banners/neon-horizon.svg",
  bannerFit: "cover",
  showInDrawer: true,
  showInFooter: true,
  order,
  ...o,
});

function buildPages(): CustomPage[] {
  return [
    page({ slug: "about-us", title: "About Us", banner: "/assets/banners/planet-pulse.svg", content: "<h2>Welcome to CineVerse</h2><p>CineVerse is a worldwide entertainment discovery platform covering movies, webseries, cartoons, anime and dramas from Hollywood, Bollywood, Pollywood, Lollywood and beyond.</p><p>Everything you see here — categories, colors, slides, titles and pages — is fully manageable from the hidden admin panel.</p>" }, 0),
    page({ slug: "contact", title: "Contact", banner: "/assets/banners/midnight-seoul.svg", content: "<h2>Get in touch</h2><p>Have a request or feedback? Reach us using the email and phone listed in the footer, or through our social channels.</p>", showInDrawer: true }, 1),
    page({ slug: "privacy-policy", title: "Privacy Policy", banner: "/assets/banners/the-last-lighthouse.svg", content: "<h2>Privacy Policy</h2><p>We respect your privacy. This demo stores your watchlist locally in your browser and does not send personal data to any server.</p><ul><li>No tracking cookies</li><li>No account required</li><li>Local watchlist only</li></ul>", showInDrawer: false }, 2),
    page({ slug: "dmca", title: "DMCA", banner: "/assets/banners/crimson-protocol.svg", content: "<h2>DMCA Notice</h2><p>All titles in this demo are fictional. If you believe content infringes your copyright, please contact us with the details and we will respond promptly.</p>", showInDrawer: false }, 3),
    page({ slug: "upcoming-schedule", title: "Upcoming Schedule", banner: "/assets/banners/dark-meridian.svg", content: "<h2>Upcoming Schedule</h2><p>Stay tuned for the next wave of releases. Use the <strong>Upcoming</strong> status filter in any category to see what's coming soon.</p><ul><li>New Hollywood sci-fi premieres</li><li>Fresh Pakistani &amp; Indian drama seasons</li><li>Anime season launches</li></ul>", showInFooter: false }, 4),
    page({ slug: "announcements", title: "Announcements", banner: "/assets/banners/dragon-ember-academy.svg", content: "<h2>Latest Announcements</h2><p>We just launched a brand-new look with category-based color themes. Explore every category to see the background and glow change!</p>", showInFooter: false }, 5),
  ];
}

export function buildSeed(): DB {
  const categories = catalog.categories as Category[];
  const titles = catalog.titles.map(buildTitle);
  return {
    version: DB_VERSION,
    settings: structuredClone(defaultSettings),
    filters: structuredClone(defaultFilters),
    categories,
    titles,
    slides: buildSlides(titles, categories),
    pages: buildPages(),
  };
}
