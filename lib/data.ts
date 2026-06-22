export type Badge = "BESTSELLER" | "NEW" | "LOW STOCK" | "ALMOST GONE" | "BACK SOON";

export type Product = {
  slug: string;
  name: string;
  collection: string;
  price: number;
  /** original price for strike-through / discount % */
  compareAt?: number;
  /** units already claimed of `total` (drives the scarcity bar) */
  sold: number;
  total: number;
  fit: "OVERSIZED" | "REGULAR" | "BOXY";
  hook: string;
  image: string;
  images?: string[];
  description?: string;
  material?: string;
  care?: string;
  highlights?: string;
  badge?: Badge;
  rating: number;
  reviews: number;
};

export const remaining = (p: Product) => Math.max(0, p.total - p.sold);
export const soldPct = (p: Product) => Math.min(100, Math.round((p.sold / p.total) * 100));
export const discountPct = (p: Product) =>
  p.compareAt ? Math.round(((p.compareAt - p.price) / p.compareAt) * 100) : 0;

export type Collection = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
};

export const NEXT_DROP = {
  name: "BRAINROT VOL. 01",
  at: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3 + 1000 * 60 * 60 * 5).toISOString(),
};

/** Site-wide flash offer (drives the hype strip + code) */
export const FLASH_OFFER = {
  code: "VILLAIN20",
  copy: "DROP WEEK — 20% OFF EVERYTHING",
  endsAt: new Date(Date.now() + 1000 * 60 * 60 * 26).toISOString(),
  freeShipOver: 2999,
};

export const COLLECTIONS: Collection[] = [
  { slug: "classics", name: "CLASSICS", tagline: "THE FOUNDATION.", description: "timeless bad influence staples. legacy over hype.", image: "/products/plot.png" },
  { slug: "anime", name: "ANIME", tagline: "LOST AGAIN.", description: "walk your own path.", image: "/products/zoro.png" },
  { slug: "brainrot", name: "BRAINROT", tagline: "CHRONICALLY ONLINE.", description: "screen time as a flex.", image: "/products/tyre.png" },
  { slug: "memes", name: "MEMES", tagline: "POST-IRONIC.", description: "high-fashion shitposting.", image: "/products/mkb-aag.png" },
  { slug: "hiphop", name: "HIPHOP", tagline: "TALK IS CHEAP.", description: "bars turned into drip.", image: "/collections/hiphop.png" },
];

export const PRODUCTS: Product[] = [
  { slug: "plot-peace-tee", name: "PLOT > PEACE TEE", collection: "CLASSICS", price: 2600, compareAt: 3400, sold: 408, total: 440, fit: "OVERSIZED", hook: "a plot is temporary. legacy is forever.", image: "/products/plot.png", images: ["/products/plot.png"], description: "Washed-black heavyweight oversized tee built for the long game. Front reads PLOT > PEACE; the back is a full strategist manifesto — a stoic marble bust dissolving into blueprint lines, chess pieces, and the line that started it all: A PLOT IS TEMPORARY. LEGACY IS FOREVER. Greatness doesn't ask for permission.", highlights: "240 GSM washed heavyweight cotton\noversized boxy fit\nfront + full back print\ngreatness doesn't ask for permission\nmade once — never restocked", material: "240 GSM washed heavyweight cotton, garment-dyed faded black.", care: "Machine wash cold inside out. Do not bleach. Tumble dry low. Iron on reverse.", badge: "BESTSELLER", rating: 4.9, reviews: 247 },
  { slug: "tyreborg-tee", name: "TYREBORG TEE", collection: "BRAINROT", price: 2500, compareAt: 3200, sold: 372, total: 420, fit: "OVERSIZED", hook: "aaj gaadi tera bhai chalayega.", image: "/products/tyre.png", images: ["/products/tyre.png"], description: "Washed-black oversized tee dripping in surreal brainrot. Front whispers 'Aaj gaadi tera bhai chalayega · NOT FOR EVERYONE.' The back is pure cursed cinema — the TYREBORG: a green-stung beer-bottle creature with a human head, dredged straight from the depths of the timeline. Chaos / culture / confidence.", highlights: "240 GSM washed heavyweight cotton\noversized boxy fit\nfront + full back print\ncertified cursed visual\nmade once — never restocked", material: "240 GSM washed heavyweight cotton, garment-dyed faded black.", care: "Machine wash cold inside out. Do not bleach. Tumble dry low. Iron on reverse.", badge: "NEW", rating: 4.8, reviews: 96 },
  { slug: "mkb-aag-tee", name: "MKB AAG TEE", collection: "MEMES", price: 2400, compareAt: 3000, sold: 478, total: 500, fit: "OVERSIZED", hook: "set the timeline on fire. literally.", image: "/products/mkb-aag.png", badge: "BESTSELLER", rating: 5.0, reviews: 521 },
  { slug: "lost-again-oversized-tee", name: "LOST AGAIN. TEE", collection: "ANIME", price: 2240, compareAt: 2800, sold: 412, total: 500, fit: "OVERSIZED", hook: "not lost. just on another path.", image: "/products/zoro.png", images: ["/products/zoro.png"], description: "Washed-black oversized tee for the ones who walk their own path. Front carries the boxed stare and the line — LOST AGAIN — while the back unsheathes the three-blade santoryu in full. No map. No clue. Just purpose.", highlights: "240 GSM washed heavyweight cotton\noversized boxy fit\nfront + full back print\nthree-sword santoryu back\nmade once — never restocked", material: "240 GSM washed heavyweight cotton, garment-dyed faded black.", care: "Machine wash cold inside out. Do not bleach. Tumble dry low. Iron on reverse.", badge: "BESTSELLER", rating: 4.9, reviews: 318 },
  { slug: "brainrot-heavyweight-hoodie", name: "BRAINROT HOODIE", collection: "BRAINROT", price: 4320, compareAt: 5400, sold: 188, total: 200, fit: "OVERSIZED", hook: "480 GSM of pure doomscroll energy.", image: "/collections/brainrot.png", badge: "ALMOST GONE", rating: 4.8, reviews: 142 },
  { slug: "cope-marble-tee", name: "COPE MARBLE TEE", collection: "MEMES", price: 1920, compareAt: 2400, sold: 96, total: 400, fit: "BOXY", hook: "a greek god mid breakdown. relatable.", image: "/collections/memes.png", badge: "NEW", rating: 4.7, reviews: 64 },
  { slug: "no-cap-chain-overcoat", name: "NO CAP OVERCOAT", collection: "HIPHOP", price: 10240, compareAt: 12800, sold: 47, total: 50, fit: "OVERSIZED", hook: "dress like the verse hits different.", image: "/collections/hiphop.png", badge: "LOW STOCK", rating: 5.0, reviews: 29 },
  { slug: "ronin-zip-hoodie", name: "RONIN ZIP HOODIE", collection: "ANIME", price: 4640, compareAt: 5800, sold: 233, total: 300, fit: "OVERSIZED", hook: "armor for the main character.", image: "/collections/anime.png", badge: "BESTSELLER", rating: 4.9, reviews: 201 },
  { slug: "touch-grass-crew", name: "TOUCH GRASS CREW", collection: "BRAINROT", price: 3520, compareAt: 4400, sold: 311, total: 350, fit: "BOXY", hook: "you won't. but the fit's clean.", image: "/collections/brainrot.png", rating: 4.6, reviews: 88 },
  { slug: "delulu-tank", name: "DELULU TANK", collection: "MEMES", price: 1600, compareAt: 2000, sold: 174, total: 250, fit: "REGULAR", hook: "manifesting. visibly.", image: "/collections/memes.png", badge: "NEW", rating: 4.7, reviews: 53 },
  { slug: "generational-cargos", name: "GENERATIONAL CARGOS", collection: "HIPHOP", price: 6240, compareAt: 7800, sold: 142, total: 180, fit: "REGULAR", hook: "more pockets than excuses.", image: "/collections/hiphop.png", rating: 4.8, reviews: 117 },
  { slug: "sigma-grindset-hoodie", name: "SIGMA GRINDSET HOODIE", collection: "BRAINROT", price: 4480, compareAt: 5600, sold: 263, total: 300, fit: "OVERSIZED", hook: "wake up. cope. repeat. look elite doing it.", image: "/collections/brainrot.png", badge: "ALMOST GONE", rating: 4.8, reviews: 156 },
  { slug: "npc-energy-tee", name: "NPC ENERGY TEE", collection: "MEMES", price: 1840, compareAt: 2300, sold: 88, total: 350, fit: "BOXY", hook: "background character to nobody.", image: "/products/mkb-aag.png", rating: 4.6, reviews: 41 },
  { slug: "final-boss-bomber", name: "FINAL BOSS BOMBER", collection: "HIPHOP", price: 8960, compareAt: 11200, sold: 71, total: 90, fit: "REGULAR", hook: "the fit they warn you about.", image: "/collections/hiphop.png", badge: "LOW STOCK", rating: 5.0, reviews: 38 },
  { slug: "senpai-oversized-tee", name: "SENPAI OVERSIZED TEE", collection: "ANIME", price: 2160, compareAt: 2700, sold: 199, total: 400, fit: "OVERSIZED", hook: "notice me. you will.", image: "/collections/anime.png", badge: "NEW", rating: 4.8, reviews: 92 },
  { slug: "ratio-d-crew", name: "RATIO'D CREW", collection: "MEMES", price: 3360, compareAt: 4200, sold: 134, total: 220, fit: "BOXY", hook: "you lost the argument. win the fit.", image: "/collections/memes.png", rating: 4.7, reviews: 73 },
  { slug: "doomscroll-shorts", name: "DOOMSCROLL SHORTS", collection: "BRAINROT", price: 2880, compareAt: 3600, sold: 156, total: 250, fit: "REGULAR", hook: "for the 3am sessions.", image: "/collections/brainrot.png", rating: 4.5, reviews: 61 },
  { slug: "plot-armor-hoodie", name: "PLOT ARMOR HOODIE", collection: "ANIME", price: 4960, compareAt: 6200, sold: 287, total: 300, fit: "OVERSIZED", hook: "you don't die in chapter one.", image: "/collections/anime.png", badge: "ALMOST GONE", rating: 4.9, reviews: 178 },
];
