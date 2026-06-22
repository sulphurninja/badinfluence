"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Star, Zap, Eye, BellRing, Plus } from "lucide-react";
import { type Product, remaining, soldPct, discountPct } from "@/lib/data";
import { formatINR, cn } from "@/lib/utils";
import { useCart } from "@/lib/cart-store";

const SIZES = ["S", "M", "L", "XL"];

// Deterministic "live viewers" so SSR/CSR match (no hydration mismatch).
const viewers = (p: Product) => 7 + (p.slug.length * 13 + p.sold) % 38;

const badgeStyle: Record<string, string> = {
  BESTSELLER: "bg-venom text-void",
  NEW: "bg-bone text-void",
  "LOW STOCK": "bg-siren text-bone",
  "ALMOST GONE": "bg-siren text-bone",
  "BACK SOON": "bg-smoke text-ash",
};

export function ProductCard({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const [picking, setPicking] = useState(false);
  const left = remaining(product);
  const pct = soldPct(product);
  const off = discountPct(product);
  const urgent = left <= 15;
  const soldOut = left <= 0;

  const quickAdd = (size: string) => {
    add({ slug: product.slug, name: product.name, price: product.price, image: product.image, size });
    setPicking(false);
  };

  return (
    <div className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden border border-smoke bg-void">
        <Link href={`/products/${product.slug}`} className="absolute inset-0 z-0">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className={cn(
              "object-cover transition-transform duration-[600ms] ease-[var(--ease-out-expo)] group-hover:scale-105",
              soldOut && "grayscale"
            )}
          />
        </Link>

        {/* Sold out overlay */}
        {soldOut && (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-void/55">
            <span className="mono-label border border-bone px-3 py-1.5 font-bold text-bone">SOLD OUT</span>
          </div>
        )}

        {/* Badges */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between p-2.5">
          {product.badge ? (
            <span className={cn("mono-label px-2 py-1 font-bold", badgeStyle[product.badge])}>
              {product.badge}
            </span>
          ) : (
            <span />
          )}
          {off > 0 && !soldOut && (
            <span className="mono-label bg-siren px-2 py-1 font-bold text-bone">-{off}%</span>
          )}
        </div>

        {/* Live viewers — hype cue for hot items */}
        {urgent && !soldOut && (
          <div className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 flex items-center gap-1.5 bg-void/80 px-2 py-1 backdrop-blur">
            <Eye className="size-3 text-venom" />
            <span className="mono-label text-bone">{viewers(product)} VIEWING</span>
          </div>
        )}

        {/* Quick add / size picker */}
        <div className="absolute inset-x-0 bottom-0 z-20">
          {soldOut ? (
            <button className="mono-label flex w-full items-center justify-center gap-1.5 border-t border-smoke bg-ink py-2.5 font-bold text-bone md:translate-y-full md:py-3 md:transition-transform md:duration-[220ms] md:ease-[var(--ease-out-expo)] md:group-hover:translate-y-0">
              <BellRing className="size-3.5" /> NOTIFY ME
            </button>
          ) : picking ? (
            <div className="flex items-stretch bg-void/95 backdrop-blur">
              {SIZES.map((s) => (
                <button
                  key={s}
                  onClick={() => quickAdd(s)}
                  className="mono-label flex-1 border-r border-smoke py-2.5 text-bone last:border-0 hover:bg-venom hover:text-void md:py-3"
                >
                  {s}
                </button>
              ))}
            </div>
          ) : (
            // Desktop: slide-up full-width bar on hover.
            <button
              onClick={() => setPicking(true)}
              className="mono-label hidden w-full translate-y-full items-center justify-center gap-1.5 bg-venom py-3 font-bold text-void transition-transform duration-[220ms] ease-[var(--ease-out-expo)] group-hover:translate-y-0 md:flex"
            >
              <Zap className="size-3.5 fill-void" /> QUICK ADD
            </button>
          )}
        </div>

        {/* Mobile: compact corner add — keeps grids clean, not repetitive */}
        {!soldOut && !picking && (
          <button
            onClick={() => setPicking(true)}
            aria-label={`Quick add ${product.name}`}
            className="absolute bottom-2 right-2 z-20 flex size-9 items-center justify-center bg-venom text-void md:hidden"
          >
            <Plus className="size-4" strokeWidth={2.5} />
          </button>
        )}
      </div>

      {/* Scarcity bar */}
      <div className="mt-3">
        <div className="flex items-center justify-between">
          <span className={cn("mono-label", urgent ? "text-siren" : "text-ash")}>
            {soldOut ? "SOLD OUT" : urgent ? `ONLY ${left} LEFT` : `${pct}% CLAIMED`}
          </span>
          <span className="mono-label text-ash">{product.sold} SOLD</span>
        </div>
        <div className="mt-1.5 h-1 w-full bg-smoke">
          <div
            className={cn("h-full transition-all", urgent ? "bg-siren" : "bg-venom")}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <Link href={`/products/${product.slug}`} className="mt-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-sm leading-tight text-bone">{product.name}</h3>
          <div className="flex items-center gap-1">
            <Star className="size-3 fill-venom text-venom" />
            <span className="font-mono text-xs text-ash">{product.rating}</span>
          </div>
        </div>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="mono-label text-bone">{formatINR(product.price)}</span>
          {product.compareAt && (
            <span className="mono-label text-ash line-through">{formatINR(product.compareAt)}</span>
          )}
        </div>
      </Link>
    </div>
  );
}
