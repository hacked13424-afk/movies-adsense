// Generates ALL local demo assets (SVG posters / banners / gallery / logo / icons)
// and the seed catalog (src/data/catalog.json).  Run once:  node scripts/gen-assets.mjs
// Everything is written inside the project (public/assets/...) so the folder is fully portable.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const A = (p) => path.join(root, "public/assets", p);
for (const d of ["posters", "banners", "gallery", "logo", "icons"]) fs.mkdirSync(A(d), { recursive: true });
fs.mkdirSync(path.join(root, "src/data"), { recursive: true });

/* ---------- helpers ---------- */
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function hex(h, s, l) {
  s /= 100; l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return "#" + [f(0), f(8), f(4)].map((x) => Math.round(x * 255).toString(16).padStart(2, "0")).join("");
}
const slugify = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/* ---------- scene renderer ---------- */
function scene(w, h, r, hue, style) {
  const c1 = `hsl(${hue},65%,24%)`, c2 = `hsl(${(hue + 40) % 360},70%,8%)`, ac = `hsl(${(hue + 25) % 360},90%,62%)`;
  let s = `<defs><linearGradient id="bg" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>` +
    `<radialGradient id="glow" cx="${(0.25 + r() * 0.5).toFixed(2)}" cy="${(0.2 + r() * 0.2).toFixed(2)}" r="0.65"><stop offset="0" stop-color="${ac}" stop-opacity=".6"/><stop offset="1" stop-color="${ac}" stop-opacity="0"/></radialGradient></defs>` +
    `<rect width="${w}" height="${h}" fill="url(#bg)"/><rect width="${w}" height="${h}" fill="url(#glow)"/>`;
  for (let i = 0; i < 45; i++) s += `<circle cx="${(r() * w).toFixed(0)}" cy="${(r() * h * 0.6).toFixed(0)}" r="${(0.6 + r() * 1.6).toFixed(1)}" fill="#fff" opacity="${(0.15 + r() * 0.5).toFixed(2)}"/>`;
  const cx = w * (0.2 + r() * 0.6), cy = h * (0.2 + r() * 0.15), rad = Math.min(w, h) * (0.09 + r() * 0.07);
  s += `<circle cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" r="${(rad * 1.7).toFixed(0)}" fill="${ac}" opacity=".18"/><circle cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" r="${rad.toFixed(0)}" fill="${ac}" opacity=".9"/>`;
  if (style === "mountain") {
    for (let l = 0; l < 4; l++) {
      const base = h * (0.55 + l * 0.1); let pts = `0,${h} `;
      for (let x = 0; x <= w + w / 8; x += w / 8) pts += `${x.toFixed(0)},${(base + (r() - 0.5) * h * 0.28).toFixed(0)} `;
      s += `<polygon points="${pts}${w},${h}" fill="hsl(${(hue + l * 12) % 360},45%,${16 - l * 3.5}%)" opacity="${(0.75 + l * 0.08).toFixed(2)}"/>`;
    }
  } else if (style === "city") {
    let x = 0;
    while (x < w) {
      const bw = w * (0.04 + r() * 0.06), bh = h * (0.18 + r() * 0.35);
      s += `<rect x="${x.toFixed(0)}" y="${(h - bh).toFixed(0)}" width="${bw.toFixed(0)}" height="${bh.toFixed(0)}" fill="hsl(${hue},40%,7%)"/>`;
      for (let k = 0; k < 7; k++) if (r() > 0.45) s += `<rect x="${(x + 4 + r() * (bw - 10)).toFixed(0)}" y="${(h - bh + 8 + r() * (bh - 20)).toFixed(0)}" width="4" height="6" fill="${ac}" opacity="${(0.4 + r() * 0.5).toFixed(2)}"/>`;
      x += bw + 2;
    }
    s += `<polygon points="${cx},${cy} ${w * 0.1},${h} ${w * 0.4},${h}" fill="${ac}" opacity=".08"/>`;
  } else if (style === "waves") {
    for (let l = 0; l < 5; l++) {
      const y = h * (0.58 + l * 0.08), amp = h * (0.03 + r() * 0.04);
      s += `<path d="M0 ${y.toFixed(0)} C ${w * 0.25} ${(y - amp).toFixed(0)}, ${w * 0.5} ${(y + amp).toFixed(0)}, ${w * 0.75} ${(y - amp).toFixed(0)} S ${w} ${y.toFixed(0)}, ${w} ${y.toFixed(0)} L ${w} ${h} L 0 ${h} Z" fill="hsl(${(hue + l * 10) % 360},55%,${22 - l * 4}%)" opacity=".85"/>`;
    }
  } else {
    for (let i = 0; i < 7; i++) s += `<circle cx="${(r() * w).toFixed(0)}" cy="${(h * (0.4 + r() * 0.5)).toFixed(0)}" r="${(Math.min(w, h) * (0.06 + r() * 0.18)).toFixed(0)}" fill="hsl(${(hue + r() * 80) % 360},75%,${35 + r() * 20}%)" opacity="${(0.25 + r() * 0.3).toFixed(2)}"/>`;
    s += `<ellipse cx="${w * 0.5}" cy="${h * 1.02}" rx="${w * 0.8}" ry="${h * 0.22}" fill="hsl(${hue},50%,10%)"/>`;
  }
  return s;
}

function wrap(name, max) {
  const words = name.split(" "), lines = []; let cur = "";
  for (const w of words) { if ((cur + " " + w).trim().length > max && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); }
  if (cur) lines.push(cur);
  return lines;
}
const STYLES = ["mountain", "city", "waves", "blobs"];

function poster(t) {
  const r = rng(hashStr(t.id + "p")), hue = t.hue, w = 600, h = 900;
  const lines = wrap(t.title, 13), fs = lines.length > 3 ? 50 : 60;
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` + scene(w, h, r, hue, STYLES[t.styleIdx]);
  svg += `<defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#fade)"/>`;
  svg += `<text x="36" y="58" font-family="Arial,Helvetica,sans-serif" font-size="20" font-weight="700" letter-spacing="6" fill="#fff" opacity=".75">CINEVERSE</text>`;
  const startY = h - 110 - (lines.length - 1) * (fs + 8);
  lines.forEach((ln, i) => { svg += `<text x="36" y="${startY + i * (fs + 8)}" font-family="Arial Black,Arial,Helvetica,sans-serif" font-size="${fs}" font-weight="900" fill="#fff" style="text-transform:uppercase">${esc(ln.toUpperCase())}</text>`; });
  svg += `<rect x="36" y="${h - 84}" width="64" height="5" rx="2" fill="hsl(${(hue + 25) % 360},90%,62%)"/>`;
  svg += `<text x="36" y="${h - 46}" font-family="Arial,Helvetica,sans-serif" font-size="22" fill="#fff" opacity=".85">${esc(t.subName)} • ${t.year}</text></svg>`;
  return svg;
}
function banner(t, variant, w, h) {
  const r = rng(hashStr(t.id + "b" + variant)), hue = (t.hue + variant * 18) % 360;
  const style = STYLES[(t.styleIdx + variant) % 4];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice">` + scene(w, h, r, hue, style) + `</svg>`;
}

/* ---------- categories ---------- */
// [slug, name, hue, placement]
const MAIN = [
  ["movies", "Movies", 355, "navbar"],
  ["webseries", "Webseries", 265, "navbar"],
  ["cartoons", "Cartoons", 32, "navbar"],
  ["cartoon-movies", "Cartoon Movies", 190, "navbar"],
  ["animation-movies", "Animation Movies", 165, "navbar"],
  ["anime-movies", "Anime Movies", 335, "navbar"],
  ["anime-series", "Anime Series", 285, "navbar"],
  ["dramas", "Dramas", 12, "navbar"],
  ["documentaries", "Documentaries", 95, "drawer"],
];
// [slug, name, parent, hue, kind, region, lang]
const SUBS = [
  ["hollywood", "Hollywood", "movies", 215, "movie", "western", "English"],
  ["bollywood", "Bollywood", "movies", 330, "movie", "indian", "Hindi"],
  ["pollywood", "Pollywood", "movies", 42, "movie", "punjabi", "Punjabi"],
  ["lollywood", "Lollywood", "movies", 150, "movie", "pakistani", "Urdu"],
  ["korean-movies", "Korean Movies", "movies", 280, "movie", "korean", "Korean"],
  ["indian-webseries", "Indian Webseries", "webseries", 8, "series", "indian", "Hindi"],
  ["hollywood-webseries", "Hollywood Webseries", "webseries", 235, "series", "western", "English"],
  ["classic-cartoons", "Classic Cartoons", "cartoons", 48, "series", "western", "English"],
  ["kids-cartoons", "Kids Cartoons", "cartoons", 100, "series", "western", "English"],
  ["family-cartoon-movies", "Family Cartoon Movies", "cartoon-movies", 190, "movie", "western", "English"],
  ["adventure-cartoon-movies", "Adventure Cartoon Movies", "cartoon-movies", 205, "movie", "western", "English"],
  ["3d-animation", "3D Animation", "animation-movies", 170, "movie", "western", "English"],
  ["2d-animation", "2D Animation", "animation-movies", 125, "movie", "western", "English"],
  ["shonen-anime-movies", "Shonen Anime Movies", "anime-movies", 345, "movie", "japanese", "Japanese"],
  ["fantasy-anime-movies", "Fantasy Anime Movies", "anime-movies", 305, "movie", "japanese", "Japanese"],
  ["shonen-series", "Shonen Series", "anime-series", 275, "series", "japanese", "Japanese"],
  ["slice-of-life-series", "Slice of Life Series", "anime-series", 320, "series", "japanese", "Japanese"],
  ["pakistani-dramas", "Pakistani Dramas", "dramas", 160, "series", "pakistani", "Urdu"],
  ["indian-dramas", "Indian Dramas", "dramas", 22, "series", "indian", "Hindi"],
  ["korean-dramas", "Korean Dramas", "dramas", 295, "series", "korean", "Korean"],
  ["turkish-dramas", "Turkish Dramas", "dramas", 0, "series", "turkish", "Turkish"],
  ["nature-docs", "Nature Documentaries", "documentaries", 130, "series", "western", "English"],
  ["true-crime-docs", "True Crime Docs", "documentaries", 250, "movie", "western", "English"],
];

/* ---------- titles: [name, genres, description] ---------- */
const T = {
  hollywood: [
    ["Neon Horizon", "Sci-Fi,Action", "A rogue pilot uncovers a corporate conspiracy hidden inside a floating megacity."],
    ["The Last Lighthouse", "Thriller,Mystery", "A storm-bound keeper discovers his lighthouse has been signalling something far worse than ships."],
    ["Crimson Protocol", "Action,Thriller", "A disgraced agent has 48 hours to stop a cyber-weapon from leaving Berlin."],
    ["Echoes of Atlas", "Adventure,Fantasy", "Cartographers race to map a lost continent that only appears during eclipses."],
  ],
  bollywood: [
    ["Dil Ki Dastaan", "Romance,Drama", "Two rival wedding planners in Jaipur discover their families share a hidden past."],
    ["Sher-e-Mumbai", "Action,Crime", "A street-smart inspector takes on the syndicate that controls Mumbai's docks."],
    ["Monsoon Diaries", "Romance,Musical", "Three friends, one rain-soaked road trip, and a love letter twenty years late."],
    ["Chakravyuh Returns", "Action,Drama", "A retired commando re-enters the fight to save his village from a ruthless builder."],
  ],
  pollywood: [
    ["Jatt Da Junoon", "Action,Drama", "A fearless farmer's son takes on a land mafia to protect his village harvest."],
    ["Pind Di Mitti", "Drama,Family", "An NRI returns to his ancestral village and rediscovers what home truly means."],
    ["Ishq Punjab", "Romance,Comedy", "A Canadian wedding crasher and a Ludhiana girl collide in a fast-talking romantic comedy."],
  ],
  lollywood: [
    ["Lahore Nights", "Crime,Thriller", "A taxi driver witnesses a crime that pulls him through the secret side of Lahore."],
    ["Raah-e-Wafa", "Romance,Drama", "A poetic love story stretching from Karachi to the northern valleys."],
    ["Shehzada Express", "Comedy,Family", "A chaotic train journey turns into a family's most unforgettable adventure."],
  ],
  "korean-movies": [
    ["Midnight Seoul", "Thriller,Mystery", "A night-shift detective follows a trail of vanishing subway passengers."],
    ["Blossom Letters", "Romance,Drama", "Letters found in an old hanok bookstore connect two strangers across decades."],
    ["Iron Peninsula", "Action,War", "A special unit crosses the border on a mission that was never meant to succeed."],
  ],
  "indian-webseries": [
    ["Raja Ka Raaj", "Crime,Drama", "The rise and fall of a small-town political kingpin and the family that fuels him."],
    ["Cyber Thana", "Crime,Thriller", "A cyber-cell in Pune hunts a hacker who leaks politicians' darkest secrets."],
    ["Startup Gully", "Comedy,Drama", "Four college friends launch a startup from a roadside tea stall."],
  ],
  "hollywood-webseries": [
    ["Dark Meridian", "Sci-Fi,Mystery", "An Arctic research crew receives a signal that appears to come from their own future."],
    ["House of Ashford", "Drama,Thriller", "A dynasty of shipping tycoons fractures after the patriarch's will is read."],
    ["Frontier Code", "Action,Adventure", "Two marshals and one stolen algorithm cross a lawless digital frontier."],
  ],
  "classic-cartoons": [
    ["Captain Whiskers", "Comedy,Family", "A heroic cat and his clumsy crew protect Pawport harbor from mischievous seagulls."],
    ["Professor Pickle", "Comedy,Adventure", "A talking pickle and his inventor friend turn kitchen experiments into time travel."],
    ["Turbo Turtles", "Action,Comedy", "Four speedy turtles race through the city to save the day, one shell-slide at a time."],
  ],
  "kids-cartoons": [
    ["Rainbow Rangers", "Family,Adventure", "Seven colourful friends use teamwork and imagination to fix problems across Rainbow Valley."],
    ["Little Planet Pals", "Family,Comedy", "Tiny aliens learn about Earth, friendship and snacks."],
    ["Baby Dino Club", "Family,Comedy", "A hatchling club explores the prehistoric playground with songs and giggles."],
  ],
  "family-cartoon-movies": [
    ["The Great Cookie Heist", "Comedy,Family", "A squad of kitchen toys plans the sweetest heist in bakery history."],
    ["Moonlight Zoo", "Family,Fantasy", "When the zoo closes, the animals throw a midnight carnival that humans must never see."],
    ["Penny and the Paper Dragon", "Family,Adventure", "A girl's origami dragon comes alive and takes her on a journey through her own drawings."],
  ],
  "adventure-cartoon-movies": [
    ["Treasure of Tiny Island", "Adventure,Family", "A pint-sized crew of pirates hunts for a treasure bigger than their island."],
    ["Rocket Rabbits", "Adventure,Sci-Fi", "Three rabbits launch a carrot-powered rocket to rescue their moon-bound grandma."],
    ["Jungle Beat", "Musical,Adventure", "A shy drummer monkey unites the jungle with the rhythm of a lifetime."],
  ],
  "3d-animation": [
    ["Skybound Sparrow", "Adventure,Family", "A small sparrow with big dreams attempts the longest migration ever flown."],
    ["Robot Orchard", "Sci-Fi,Family", "A lonely farm robot tends the last orchard on a dying planet."],
    ["Frost Kingdom Quest", "Fantasy,Adventure", "A young ice-mage must thaw her kingdom's frozen heart before spring never returns."],
  ],
  "2d-animation": [
    ["Paper Moon", "Fantasy,Drama", "A hand-drawn fable about a lamplighter who tries to rescue a fallen moon."],
    ["The Inkwell Detective", "Mystery,Comedy", "A cartoon detective solves crimes inside the pages of a forgotten sketchbook."],
    ["Wind Painter", "Fantasy,Adventure", "A boy discovers his brush can paint the wind and the storms that follow."],
  ],
  "shonen-anime-movies": [
    ["Blade of Daybreak", "Action,Fantasy", "A young swordsman faces the demon general who swallowed the sun."],
    ["Spirit Fist: Final Arena", "Action,Supernatural", "The strongest fighters in three worlds gather for one last tournament."],
    ["Celestial Hunters: Rebirth", "Action,Sci-Fi", "Star-hunters race to stop a dying galaxy from collapsing into a singularity."],
  ],
  "fantasy-anime-movies": [
    ["Garden of Floating Stars", "Fantasy,Romance", "A florist and a star-keeper fall in love in a garden that drifts above the clouds."],
    ["Whisper of the Fox Shrine", "Fantasy,Supernatural", "A shrine maiden strikes a bargain with a nine-tailed fox to save her village."],
    ["Tidewalker", "Fantasy,Adventure", "A girl who can walk on the sea follows the tide to a drowned empire."],
  ],
  "shonen-series": [
    ["Dragon Ember Academy", "Action,Fantasy", "Students with dragon-fire bloodlines train to defend the realm from the ash legion."],
    ["Zero Gravity Fist", "Action,Sci-Fi", "In zero-g colonies, street fighters use momentum to climb the galactic leagues."],
    ["Phantom Ronin", "Action,Supernatural", "A wandering swordsman bound to a ghost blade hunts demons across feudal Japan."],
  ],
  "slice-of-life-series": [
    ["Cafe at the End of Spring", "Slice of Life,Romance", "A tiny cafe, a quiet barista and the regulars who change his life."],
    ["Tuesday Club", "Slice of Life,Comedy", "Five misfit students start a club whose only rule is to meet every Tuesday."],
    ["Seaside Notebook", "Slice of Life,Drama", "A transfer student records the small wonders of a sleepy fishing town."],
  ],
  "pakistani-dramas": [
    ["Saaya-e-Dil", "Romance,Drama", "A reluctant marriage of convenience slowly turns into an unbreakable bond."],
    ["Mera Aangan Soona", "Family,Drama", "Three generations under one roof face a secret that threatens to divide them."],
    ["Bandish", "Romance,Drama", "Two childhood friends are separated by class and reunited by fate."],
    ["Gul-e-Rana", "Drama,Mystery", "A young teacher in a small town uncovers the truth behind a decades-old disappearance."],
  ],
  "indian-dramas": [
    ["Ghar Ki Roshni", "Family,Drama", "A daughter-in-law holds a fractured joint family together against all odds."],
    ["Rishton Ka Safar", "Family,Drama", "A journey through love, loss and the relationships that define us."],
    ["Mehendi Wali Kahani", "Romance,Drama", "A mehendi artist's designs unlock a love story spanning two cities."],
  ],
  "korean-dramas": [
    ["Moonlit Palace", "Historical,Romance", "A court physician and a hidden prince defy palace politics under the moonlit sky."],
    ["Seoul Rookies", "Drama,Comedy", "Five interns survive office politics, deadlines and unexpected romance."],
    ["Snowfall Promise", "Romance,Drama", "A promise made during a first snowfall brings two souls together a decade later."],
  ],
  "turkish-dramas": [
    ["Bosphorus Secrets", "Drama,Mystery", "An architect inherits a waterfront mansion and the secrets buried in its walls."],
    ["Golden Anatolia", "Drama,Historical", "A sweeping saga of two families across the changing landscapes of Anatolia."],
    ["Fire & Silk", "Romance,Drama", "A silk merchant's daughter and a rebel jeweller are bound by a dangerous love."],
  ],
  "nature-docs": [
    ["Planet Pulse", "Documentary,Adventure", "A cinematic journey through the rhythms that keep our planet alive."],
    ["Deep Blue Frontier", "Documentary,Adventure", "Explorers descend into the unmapped trenches of the deep ocean."],
    ["Wild Highlands", "Documentary", "A year in the life of the mountain wildlife that thrives above the clouds."],
  ],
  "true-crime-docs": [
    ["Cold Case Files: Harbor", "Documentary,Crime", "Investigators reopen a thirty-year-old harbor disappearance."],
    ["The Vanishing Bridge", "Documentary,Mystery", "Witnesses recount the night an entire bridge crew vanished."],
    ["Inside the Heist", "Documentary,Crime", "The masterminds, the plan and the aftermath of a record-breaking robbery."],
  ],
};

const POOLS = {
  western: [["James", "Olivia", "Marcus", "Elena", "Daniel", "Sophie", "Victor", "Hannah", "Ethan", "Maya"], ["Carter", "Hughes", "Novak", "Bennett", "Sterling", "Reyes", "Holloway", "Quinn", "Mercer", "Vance"]],
  indian: [["Arjun", "Priya", "Rohan", "Ananya", "Vikram", "Neha", "Kabir", "Meera", "Aditya", "Sanya"], ["Kapoor", "Sharma", "Malhotra", "Verma", "Khanna", "Iyer", "Mehra", "Bhatia", "Rao", "Singh"]],
  punjabi: [["Gurpreet", "Simran", "Harjit", "Jasleen", "Amrit", "Navdeep", "Balwinder", "Mehak"], ["Gill", "Sidhu", "Dhillon", "Brar", "Sandhu", "Randhawa", "Grewal", "Bajwa"]],
  pakistani: [["Ahsan", "Sana", "Bilal", "Hira", "Zain", "Mahnoor", "Hamza", "Areeba", "Danish", "Iqra"], ["Malik", "Chaudhry", "Qureshi", "Siddiqui", "Raza", "Khan", "Hashmi", "Ansari"]],
  korean: [["Min-jun", "Seo-yeon", "Ji-ho", "Ha-eun", "Do-yoon", "Soo-ah", "Hyun-woo", "Yuna"], ["Kim", "Park", "Lee", "Choi", "Jung", "Han", "Yoon", "Kang"]],
  japanese: [["Haruto", "Yui", "Ren", "Sakura", "Kaito", "Mio", "Sora", "Aoi"], ["Tanaka", "Sato", "Mori", "Hayashi", "Kobayashi", "Ito", "Nakamura", "Fujita"]],
  turkish: [["Emre", "Elif", "Kerem", "Zeynep", "Burak", "Defne", "Mert", "Selin"], ["Yilmaz", "Demir", "Kaya", "Aydin", "Celik", "Arslan", "Polat", "Sahin"]],
};
const pickName = (region, n) => { const [f, l] = POOLS[region]; return `${f[n % f.length]} ${l[(n * 7 + 3) % l.length]}`; };
const QUALS = [["720p", "1080p"], ["1080p"], ["480p", "720p", "1080p"], ["720p", "1080p", "4K"], ["1080p", "4K"]];
const KID_SUBS = new Set(["classic-cartoons", "kids-cartoons", "family-cartoon-movies", "adventure-cartoon-movies", "3d-animation", "2d-animation"]);

/* ---------- build catalog ---------- */
const categories = [];
MAIN.forEach(([slug, name, hue, placement], i) => categories.push({ id: slug, slug, name, parentId: null, placement, accentColor: hex(hue, 85, 56), pageBgColor: hex(hue, 48, 9), order: i, description: `Browse all ${name}` }));
SUBS.forEach(([slug, name, parent, hue], i) => categories.push({ id: slug, slug, name, parentId: parent, placement: "hidden", accentColor: hex(hue, 85, 57), pageBgColor: hex(hue, 52, 9.5), order: i, description: `${name} collection` }));

const titles = [];
for (const sub of SUBS) {
  const [subSlug, subName, parent, hue, kind, region, lang] = sub;
  (T[subSlug] || []).forEach(([name, g, desc], i) => {
    const id = slugify(name), h = hashStr(id), genres = g.split(",");
    let status = "Released", year = 2018 + (h % 8);
    if (kind === "series" && (h % 3 === 1)) { status = "Ongoing"; year = 2025 + (h % 2); }
    else if (h % 9 === 0) { status = "Upcoming"; year = 2026 + (h % 2); }
    const mm = String(1 + (h % 12)).padStart(2, "0"), dd = String(1 + (h % 27)).padStart(2, "0");
    const releaseDate = `${year}-${mm}-${dd}`;
    const mins = 85 + (h % 75), eps = 8 + (h % 17);
    const dubbedPool = ["Hindi", "Urdu", "Punjabi", "English"];
    const langs = new Set(); if (dubbedPool.includes(lang)) langs.add(lang);
    langs.add(dubbedPool[(h >>> 3) % 4]); if (h % 3 === 0) langs.add(dubbedPool[(h >>> 5) % 4]); if (h % 4 === 0) langs.add("Dual Audio");
    let age = "U/A 13+";
    if (KID_SUBS.has(subSlug)) age = parent === "animation-movies" ? "U/A 7+" : "U";
    else if (genres.some((x) => ["Crime", "Thriller", "Action", "War", "Mystery"].includes(x))) age = "U/A 16+";
    else if (subSlug.includes("docs")) age = "U/A 13+";
    const castCount = KID_SUBS.has(subSlug) ? 3 : 4;
    titles.push({
      id, title: name, category: parent, sub: subSlug, subName, hue: (hue + ((h % 31) - 15) + 360) % 360, styleIdx: h % 4,
      genres, year, quality: QUALS[h % QUALS.length], languages: [...langs], language: lang, status,
      rating: Math.round((6.2 + (h % 32) / 10) * 10) / 10,
      duration: kind === "movie" ? `${Math.floor(mins / 60)}h ${mins % 60}m` : `${35 + (h % 25)}m / ep`,
      episodes: kind === "series" ? `${1 + (h % 3)} Season${h % 3 ? "s" : ""} · ${eps} Episodes` : "",
      releaseDate, ageRating: age,
      description: desc + (kind === "movie" ? " A visually rich story told with heart, humour and unforgettable moments." : " Every episode deepens the mystery, the emotion and the stakes."),
      cast: Array.from({ length: castCount }, (_, k) => pickName(region, (h >>> (k + 1)) + k)),
      director: pickName(region, (h >>> 2) + 5),
      trending: i === 0 || h % 3 === 0,
      views: 5000 + (h % 95000),
    });
  });
}

/* ---------- write assets ---------- */
for (const t of titles) {
  fs.writeFileSync(A(`posters/${t.id}.svg`), poster(t));
  fs.writeFileSync(A(`banners/${t.id}.svg`), banner(t, 0, 1920, 1080));
  fs.writeFileSync(A(`gallery/${t.id}-1.svg`), banner(t, 1, 1280, 720));
  fs.writeFileSync(A(`gallery/${t.id}-2.svg`), banner(t, 2, 1280, 720));
}
const cleaned = titles.map(({ hue, styleIdx, ...rest }) => rest);
fs.writeFileSync(path.join(root, "src/data/catalog.json"), JSON.stringify({ categories, titles: cleaned }, null, 1));

// placeholders / logo / icons
fs.writeFileSync(A("posters/placeholder.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 900"><rect width="600" height="900" fill="#16161d"/><rect x="200" y="360" width="200" height="140" rx="16" fill="none" stroke="#444" stroke-width="8"/><polygon points="275,400 275,460 325,430" fill="#555"/></svg>`);
fs.writeFileSync(A("banners/placeholder.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080"><rect width="1920" height="1080" fill="#101016"/><circle cx="960" cy="540" r="140" fill="none" stroke="#333" stroke-width="10"/><polygon points="925,480 925,600 1030,540" fill="#333"/></svg>`);
const mark = `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff3d4a"/><stop offset="1" stop-color="#b20710"/></linearGradient></defs><rect x="4" y="4" width="92" height="92" rx="22" fill="url(#g)"/><polygon points="38,26 38,74 78,50" fill="#fff"/><polygon points="22,32 22,68 34,50" fill="#fff" opacity=".55"/>`;
fs.writeFileSync(A("logo/logo.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 100" width="520" height="100">${mark}<text x="116" y="68" font-family="Arial Black,Arial,Helvetica,sans-serif" font-size="56" font-weight="900" letter-spacing="2" fill="#fff">CINE<tspan fill="#ff3d4a">VERSE</tspan></text></svg>`);
fs.writeFileSync(A("logo/logo-mark.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">${mark}</svg>`);
fs.writeFileSync(A("icons/favicon.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${mark}</svg>`);
fs.writeFileSync(A("README.txt"), "All images used by the demo are stored here and referenced with relative paths (/assets/...).\nposters/  banners/  gallery/  logo/  icons/\nUploads made inside the Admin Panel are stored in the browser data (use Export JSON to back them up).\n");
console.log(`Generated ${titles.length} titles, ${categories.length} categories.`);
