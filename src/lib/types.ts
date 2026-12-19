export type Fit = "cover" | "contain";
export type Placement = "navbar" | "drawer" | "both" | "hidden";

export interface Category {
  id: string;
  slug: string;
  name: string;
  parentId: string | null;
  placement: Placement;
  accentColor: string;
  pageBgColor: string;
  order: number;
  description?: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface Title {
  id: string;
  title: string;
  category: string; // main category id
  sub: string; // sub-category id ("" = none)
  genres: string[];
  year: number;
  quality: string[];
  languages: string[]; // dubbed languages
  language: string; // original language
  status: string;
  rating: number;
  duration: string;
  episodes: string;
  releaseDate: string;
  ageRating: string;
  description: string;
  cast: string[];
  director: string;
  poster: string;
  banner: string;
  gallery: string[];
  videos: LinkItem[]; // trailers / videos (url, data-url or embed)
  links: LinkItem[]; // action / watch / download links
  trending: boolean;
  views: number;
  posterFit: Fit;
  createdAt: string;
}

export interface Slide {
  id: string;
  target: string; // "home" or category id
  title: string;
  description: string;
  image: string;
  fit: Fit;
  heightVh: number; // 0 = use global
  tag: string;
  rating: number;
  duration: string;
  year: number;
  quality: string;
  ageRating: string;
  genres: string[];
  titleId: string; // optional link to a title
  actionLabel: string;
  actionUrl: string;
  active: boolean;
  order: number;
}

export interface CustomPage {
  id: string;
  slug: string;
  title: string;
  banner: string;
  bannerFit: Fit;
  content: string; // sanitized HTML
  showInDrawer: boolean;
  showInFooter: boolean;
  order: number;
}

export interface Settings {
  siteName: string;
  tagline: string;
  logo: string;
  logoHeight: number; // px
  logoMaxWidth: number; // px
  favicon: string;
  contactEmail: string;
  contactPhone: string;
  social: { facebook: string; twitter: string; instagram: string; youtube: string; telegram: string };
  footerText: string;
  seoTitle: string;
  seoDescription: string;
  accentColor: string;
  pageBgColor: string;
  posterFit: Fit;
  posterAspect: string; // "2/3" | "3/4" | "1/1" | "16/9"
  heroHeightVh: number;
  heroFit: Fit;
  heroInterval: number; // ms
}

export interface FilterOptions {
  years: string[];
  genres: string[];
  qualities: string[];
  languages: string[];
  statuses: string[];
  ageRatings: string[];
}

export interface DB {
  version: number;
  settings: Settings;
  filters: FilterOptions;
  categories: Category[];
  titles: Title[];
  slides: Slide[];
  pages: CustomPage[];
}
