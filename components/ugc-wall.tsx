"use client";

import Image from "next/image";
import Link from "next/link";
import { Play, ShoppingBag, Heart } from "lucide-react";
import type { Product } from "@/lib/data";
import { SectionHeader } from "@/components/section-header";

const HANDLES = ["@delulu_king", "@ronin.exe", "@npc_no_more", "@chronically.on", "@final_boss", "@touch_grass", "@ratio_lord", "@main_charactr"];
const LIKES = ["12.4k", "8.1k", "21.7k", "5.9k", "33.2k", "9.6k", "14.8k", "7.2k"];

// Bento layout: index → span classes (varied crops feel like a real feed)
const SPANS = [
  "col-span-2 row-span-2", // big hero tile
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2", // tall
  "col-span-1 row-span-1",
  "col-span-2 row-span-1", // wide
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
];
const VIDEO_TILES = new Set([0, 3]);

export function UgcWall({ products }: { products: Product[] }) {
  const tiles = products.slice(0, 8);
  if (tiles.length < 8) {
    while (tiles.length < 8) tiles.push(products[tiles.length % products.length]);
  }

  return (
    <section className="py-[clamp(40px,8vw,96px)]">
      <div className="mx-auto max-w-[1440px] px-[clamp(16px,5vw,96px)]">
        <SectionHeader
          index="05"
          eyebrow="#BADINFLUENCE · THE FEED"
          title="WORN IN THE WILD"
          meta="★ 4.9 · 48,000+ SHIPPED"
          href="/cult"
          hrefLabel="JOIN THE CULT"
        />

        <div className="mt-8 grid auto-rows-[120px] grid-cols-2 gap-2 sm:auto-rows-[150px] sm:grid-cols-3 md:auto-rows-[180px] md:grid-cols-4">
          {tiles.map((p, i) => (
            <Link
              key={i}
              href={`/products/${p.slug}`}
              className={`group relative overflow-hidden border border-smoke ${SPANS[i]}`}
            >
              <Image
                src={p.image}
                alt={`${HANDLES[i]} wearing ${p.name}`}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/10 to-void/30 opacity-80 transition-opacity group-hover:opacity-100" />

              {VIDEO_TILES.has(i) && (
                <span className="absolute right-2 top-2 flex size-8 items-center justify-center border border-bone/40 bg-void/50 backdrop-blur">
                  <Play className="size-3.5 fill-bone text-bone" />
                </span>
              )}

              {/* handle + likes */}
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-2.5">
                <span className="mono-label text-bone/90 drop-shadow">{HANDLES[i]}</span>
                <span className="mono-label flex items-center gap-1 text-bone/90 drop-shadow">
                  <Heart className="size-3 fill-siren text-siren" /> {LIKES[i]}
                </span>
              </div>

              {/* shop the look */}
              <div className="absolute inset-x-0 bottom-0 flex translate-y-2 items-center gap-1.5 p-2.5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <ShoppingBag className="size-3.5 text-venom" />
                <span className="mono-label truncate text-bone">SHOP THE LOOK · {p.name}</span>
              </div>
            </Link>
          ))}
        </div>

        <p className="mono-label mt-6 text-center text-ash">
          TAG <span className="text-venom">@BADINFLUENCE</span> + <span className="text-venom">#WORNFOREVER</span> TO GET FEATURED
        </p>
      </div>
    </section>
  );
}
