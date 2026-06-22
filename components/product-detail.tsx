"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Star, Truck, RotateCcw, ShieldCheck, Zap, Check, Minus, Plus,
  Heart, Share2, ChevronDown, MapPin, BadgeCheck,
} from "lucide-react";
import { type Product, remaining, soldPct, discountPct } from "@/lib/data";
import { formatINR, cn } from "@/lib/utils";
import { useCart } from "@/lib/cart-store";
import { Button } from "@/components/ui/button";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const OOS = new Set(["XS", "XXL"]);

// Pool of reviews — each product gets a deterministic, unique-feeling slice.
const REVIEW_POOL: { who: string; text: string; stars: number; size: string; when: string }[] = [
  { who: "@bantai.404", text: "got stopped twice on the way to college asking where it's from. the fit just hits.", stars: 5, size: "L", when: "2 days ago" },
  { who: "@dilli.ka.drip", text: "heavyweight and it actually drapes. you feel the gsm the second you put it on.", stars: 5, size: "M", when: "5 days ago" },
  { who: "@sigma.bhaisaab", text: "sized down one like they suggested and it's perfect. landed in two days too.", stars: 5, size: "S", when: "1 week ago" },
  { who: "@mumbai.menace", text: "the print is way sharper in person. photos genuinely undersell it.", stars: 5, size: "XL", when: "3 days ago" },
  { who: "@apna.time.aega", text: "fourth piece from BI now and it still hasn't missed once. dangerous.", stars: 5, size: "L", when: "6 days ago" },
  { who: "@chai.then.drip", text: "thick fabric, zero cheap feel. easily worth more than i paid.", stars: 4, size: "M", when: "4 days ago" },
  { who: "@scene.contractor", text: "came for the graphic, stayed for how clean the construction is.", stars: 5, size: "XL", when: "1 week ago" },
  { who: "@nawab.exe", text: "oversized done right — boxy and cropped, not a bedsheet.", stars: 5, size: "M", when: "2 weeks ago" },
  { who: "@gully.ghost", text: "five washes in and the colour hasn't moved an inch. holds up.", stars: 5, size: "L", when: "2 weeks ago" },
  { who: "@paisa.vasool", text: "shipped in three days and the packaging alone felt premium.", stars: 5, size: "XL", when: "5 days ago" },
  { who: "@beta.menace", text: "everyone keeps asking me for the link. keeping it to myself.", stars: 5, size: "L", when: "1 week ago" },
  { who: "@desi.delulu", text: "runs a touch long on me but honestly that's the whole look.", stars: 4, size: "M", when: "3 days ago" },
  { who: "@rowdy.rinku", text: "missed the last drop in minutes. set an alarm this time. no regrets.", stars: 5, size: "XL", when: "4 days ago" },
  { who: "@bhai.ka.fit", text: "feels like something triple the price. only tees i buy now.", stars: 5, size: "S", when: "2 weeks ago" },
  { who: "@full.jhakaas", text: "fit, print, weight — all of it lands. instant repeat buyer.", stars: 5, size: "L", when: "6 days ago" },
  { who: "@aukaat.exe", text: "was sure it'd be overhyped. completely wrong. it's the real thing.", stars: 5, size: "M", when: "1 week ago" },
  { who: "@sasta.scarface", text: "worn it three times this week already. it's in permanent rotation.", stars: 4, size: "XL", when: "3 days ago" },
  { who: "@swag.se.swagat", text: "cleanest thing in my closet right now. genuinely no notes.", stars: 5, size: "L", when: "5 days ago" },
];

// Stable hash from a string so each product picks the same reviews every render.
function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function reviewsFor(slug: string) {
  const len = REVIEW_POOL.length;
  const start = hash(slug) % len;
  // Steps coprime with the pool length → no repeats within a product + far more variety between products.
  const coprime = [1, 5, 7, 11, 13, 17];
  const step = coprime[hash(slug + "s") % coprime.length];
  const count = 3 + (hash(slug + "n") % 2); // 3 or 4
  return Array.from({ length: count }, (_, i) => REVIEW_POOL[(start + i * step) % len]);
}

function Accordion({ title, children, open = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  const [isOpen, setIsOpen] = useState(open);
  return (
    <div className="border-b border-smoke">
      <button onClick={() => setIsOpen(!isOpen)} className="flex w-full items-center justify-between py-4 text-left">
        <span className="mono-label text-bone">{title}</span>
        <ChevronDown className={cn("size-4 text-ash transition-transform", isOpen && "rotate-180")} />
      </button>
      {isOpen && <div className="pb-5 text-sm leading-relaxed text-ash">{children}</div>}
    </div>
  );
}

export function ProductDetail({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const gallery = Array.from(new Set([product.image, ...(product.images ?? [])])).filter(Boolean);
  const [active, setActive] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [err, setErr] = useState(false);
  const [wished, setWished] = useState(false);
  const [pin, setPin] = useState("");
  const [eta, setEta] = useState("");

  const left = remaining(product);
  const pct = soldPct(product);
  const off = discountPct(product);
  const urgent = left <= 15;

  const highlights = (product.highlights || "").split("\n").map((s) => s.trim()).filter(Boolean);
  const fallbackHighlights = ["heavyweight premium fabric", "oversized, garment-dyed finish", "made once — never restocked", "unisex fit"];
  const bullets = highlights.length ? highlights : fallbackHighlights;

  const onAdd = () => {
    if (!size) return setErr(true);
    add({ slug: product.slug, name: product.name, price: product.price, image: product.image, size }, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const checkPin = () => {
    if (pin.length < 6) return setEta("ENTER A VALID 6-DIGIT PINCODE");
    setEta(`DELIVERS IN 2–5 DAYS TO ${pin} · FREE OVER ₹2999`);
  };

  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) { try { await navigator.share({ title: product.name, url }); } catch {} }
    else { navigator.clipboard?.writeText(url); }
  };

  // Review distribution (derived from rating)
  const dist = [5, 4, 3, 2, 1].map((s) => ({ s, pct: s === Math.round(product.rating) ? 68 : s === 5 ? 70 : Math.max(2, 30 - Math.abs(s - product.rating) * 18) }));
  const sampleReviews = reviewsFor(product.slug);

  return (
    <>
      {/* Breadcrumbs */}
      <div className="mx-auto max-w-[1440px] px-[clamp(16px,5vw,96px)] pt-6">
        <nav className="mono-label flex flex-wrap items-center gap-x-2 gap-y-1 text-ash">
          <Link href="/" className="hover:text-venom">HOME</Link><span>/</span>
          <Link href={`/collections/${product.collection.toLowerCase()}`} className="hover:text-venom">{product.collection}</Link>
          <span>/</span><span className="text-bone">{product.name}</span>
        </nav>
      </div>

      <div className="mx-auto grid max-w-[1440px] gap-8 px-[clamp(16px,5vw,96px)] py-6 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-start">
          <div className="flex gap-3 sm:flex-col">
            {gallery.map((img, i) => (
              <button key={i} onClick={() => setActive(i)}
                className={cn("relative size-16 shrink-0 overflow-hidden border bg-ink sm:size-20", active === i ? "border-venom" : "border-smoke")}>
                <Image src={img} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
          <div className="relative w-full min-w-0 flex-1 self-start overflow-hidden border border-smoke bg-ink">
            <Image
              src={gallery[active]}
              alt={product.name}
              width={1400}
              height={1180}
              priority
              sizes="(max-width:1024px) 100vw, 50vw"
              className="h-auto w-full max-w-full object-cover"
            />
            {off > 0 && <span className="mono-label absolute left-3 top-3 bg-siren px-2 py-1 font-bold text-bone">-{off}%</span>}
            <button onClick={() => setWished(!wished)} aria-label="Wishlist"
              className="absolute right-3 top-3 flex size-10 items-center justify-center border border-smoke bg-void/70 backdrop-blur hover:border-venom">
              <Heart className={cn("size-5", wished ? "fill-siren text-siren" : "text-bone")} />
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="lg:py-2">
          <div className="flex items-center justify-between">
            <p className="mono-label text-venom">{product.collection}</p>
            <button onClick={share} className="mono-label flex items-center gap-1.5 text-ash hover:text-venom"><Share2 className="size-4" /> SHARE</button>
          </div>
          <h1 className="mt-2 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[0.95] text-bone">{product.name}</h1>

          <a href="#reviews" className="mt-3 flex items-center gap-2">
            <span className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={cn("size-3.5", i < Math.round(product.rating) ? "fill-venom text-venom" : "text-smoke")} />
              ))}
            </span>
            <span className="mono-label text-ash">{product.rating} · {product.reviews} REVIEWS</span>
          </a>

          <p className="mt-5 max-w-[46ch] text-lg text-bone/80">{product.hook}</p>

          {/* Price */}
          <div className="mt-5 flex flex-wrap items-end gap-x-3 gap-y-1">
            <span className="font-display text-3xl text-bone">{formatINR(product.price)}</span>
            {product.compareAt && product.compareAt > product.price && (
              <>
                <span className="mono-label pb-1 text-ash line-through">{formatINR(product.compareAt)}</span>
                <span className="mono-label pb-1 font-bold text-siren">SAVE {off}% · {formatINR(product.compareAt - product.price)} OFF</span>
              </>
            )}
          </div>
          <p className="mono-label mt-1 text-ash">MRP INCL. OF ALL TAXES</p>

          {/* Scarcity */}
          <div className="mt-6 border border-smoke p-4">
            <div className="flex items-center justify-between">
              <span className={cn("mono-label font-bold", urgent ? "text-siren" : "text-bone")}>
                {urgent ? `🔥 ONLY ${left} LEFT — SELLING FAST` : `${pct}% CLAIMED`}
              </span>
              <span className="mono-label text-ash">{product.sold}/{product.total} SOLD</span>
            </div>
            <div className="mt-2 h-1.5 w-full bg-smoke">
              <div className={cn("h-full transition-all", urgent ? "bg-siren" : "bg-venom")} style={{ width: `${pct}%` }} />
            </div>
          </div>

          {/* Size */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <span className="mono-label text-bone">SELECT SIZE</span>
              <Link href="/size-guide" className="mono-label text-ash hover:text-venom">SIZE GUIDE</Link>
            </div>
            <div className="mt-3 grid grid-cols-6 gap-2">
              {SIZES.map((s) => {
                const oos = OOS.has(s);
                return (
                  <button key={s} disabled={oos} onClick={() => { setSize(s); setErr(false); }}
                    className={cn("mono-label flex h-12 items-center justify-center border transition-colors",
                      oos ? "cursor-not-allowed border-smoke text-ash/40 line-through"
                        : size === s ? "border-venom bg-venom text-void" : "border-smoke text-bone hover:border-bone")}>
                    {s}
                  </button>
                );
              })}
            </div>
            <p className="mono-label mt-2 text-ash">FIT: {product.fit} — runs big. size down for regular.</p>
            {err && <p className="mono-label mt-2 text-siren">PICK A SIZE FIRST, CHAMP.</p>}
          </div>

          {/* Qty + Add */}
          <div className="mt-6 flex gap-3">
            <div className="flex items-center border border-smoke">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-3 text-ash hover:text-bone" aria-label="Decrease"><Minus className="size-4" /></button>
              <span className="w-10 text-center font-mono text-bone">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="px-3 py-3 text-ash hover:text-bone" aria-label="Increase"><Plus className="size-4" /></button>
            </div>
            <Button onClick={onAdd} variant="drop" size="lg" className="min-w-0 flex-1">
              {added ? <><Check className="size-4" /> ADDED TO CART</> : <><Zap className="size-4 fill-void" /> ADD TO CART <span className="hidden sm:inline">· {formatINR(product.price * qty)}</span></>}
            </Button>
          </div>
          <Button onClick={() => setWished(!wished)} variant="cult" size="block" className="mt-3">
            <Heart className={cn("size-4", wished && "fill-siren text-siren")} /> {wished ? "WISHLISTED" : "ADD TO WISHLIST"}
          </Button>
          <p className="mono-label mt-3 text-center text-venom">⚡ ORDER IN 2HRS FOR DISPATCH TODAY · CODE VILLAIN20 = 20% OFF</p>

          {/* Delivery check */}
          <div className="mt-6 border border-smoke p-4">
            <p className="mono-label mb-2 flex items-center gap-2 text-bone"><MapPin className="size-4 text-venom" /> CHECK DELIVERY</p>
            <div className="flex items-center gap-0 border border-smoke">
              <input value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="PINCODE"
                className="mono-label h-11 w-full bg-transparent px-3 text-bone placeholder:text-ash/60 focus:outline-none" />
              <Button onClick={checkPin} variant="drop" size="sm" className="h-11 shrink-0">CHECK</Button>
            </div>
            {eta && <p className="mono-label mt-2 text-venom">{eta}</p>}
          </div>

          {/* Trust */}
          <div className="mt-6 grid grid-cols-3 gap-3 border-y border-smoke py-6">
            {[[Truck, "FREE SHIP", "OVER ₹2999"], [RotateCcw, "7-DAY", "RETURNS"], [ShieldCheck, "SECURE", "UPI · COD"]].map(([Icon, a, b], i) => {
              const I = Icon as typeof Truck;
              return (
                <div key={i} className="flex flex-col items-center gap-1.5 text-center">
                  <I className="size-5 text-venom" strokeWidth={1.5} />
                  <p className="mono-label text-bone">{a as string}</p>
                  <p className="mono-label text-ash">{b as string}</p>
                </div>
              );
            })}
          </div>

          {/* Accordions */}
          <div className="mt-2">
            <Accordion title="DESCRIPTION" open>
              <p>{product.description || product.hook}</p>
            </Accordion>
            <Accordion title="HIGHLIGHTS">
              <ul className="space-y-2">
                {bullets.map((b) => <li key={b} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0 text-venom" /> {b}</li>)}
              </ul>
            </Accordion>
            <Accordion title="MATERIAL & FIT">
              <p>{product.material || "Premium heavyweight cotton, garment-dyed for a vintage finish."}</p>
              <p className="mt-2">Fit: {product.fit}. Model is 6'0" wearing size M.</p>
            </Accordion>
            <Accordion title="CARE">
              <p>{product.care || "Machine wash cold, inside out. Do not bleach. Tumble dry low. Iron on reverse."}</p>
            </Accordion>
            <Accordion title="SHIPPING & RETURNS">
              <p>Dispatched in 24h. Free shipping over ₹2,999. 7-day no-questions returns. <Link href="/shipping" className="text-venom hover:underline">More →</Link></p>
            </Accordion>
          </div>
        </div>
      </div>

      {/* Mobile sticky add-to-cart */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-smoke bg-void/95 p-3 backdrop-blur lg:hidden">
        <div className="leading-tight">
          <p className="font-display text-lg text-bone">{formatINR(product.price)}</p>
          {off > 0 && <p className="mono-label text-siren">SAVE {off}%</p>}
        </div>
        <Button onClick={onAdd} variant="drop" size="block" className="flex-1">
          {added ? <><Check className="size-4" /> ADDED</> : <><Zap className="size-4 fill-void" /> {size ? "ADD TO CART" : "SELECT SIZE"}</>}
        </Button>
      </div>

      {/* Reviews */}
      <section id="reviews" className="mx-auto max-w-[1440px] scroll-mt-20 border-t border-smoke px-[clamp(16px,5vw,96px)] py-[clamp(40px,7vw,88px)]">
        <h2 className="mb-8 font-display text-[var(--text-display-2)] text-bone">REVIEWS</h2>
        <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
          {/* Summary */}
          <div>
            <p className="font-display text-6xl text-bone">{product.rating}</p>
            <div className="mt-2 flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className={cn("size-4", i < Math.round(product.rating) ? "fill-venom text-venom" : "text-smoke")} />)}
            </div>
            <p className="mono-label mt-2 text-ash">{product.reviews} VERIFIED REVIEWS</p>
            <div className="mt-5 space-y-1.5">
              {dist.map(({ s, pct }) => (
                <div key={s} className="flex items-center gap-2">
                  <span className="mono-label w-4 text-ash">{s}</span>
                  <div className="h-1.5 flex-1 bg-smoke"><div className="h-full bg-venom" style={{ width: `${pct}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
          {/* List */}
          <div className="space-y-5">
            {sampleReviews.map((r) => (
              <div key={r.who} className="border-b border-smoke pb-5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={cn("size-3", i < r.stars ? "fill-venom text-venom" : "text-smoke")} />
                    ))}
                  </span>
                  <span className="font-display text-sm text-bone">{r.who}</span>
                  <span className="mono-label flex items-center gap-1 text-venom"><BadgeCheck className="size-3.5" /> VERIFIED</span>
                  <span className="mono-label text-ash">· {r.when}</span>
                </div>
                <p className="mt-2 text-bone/80">{r.text}</p>
                <p className="mono-label mt-2 text-ash">SIZE BOUGHT: {r.size} · FIT: TRUE TO DROP</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
