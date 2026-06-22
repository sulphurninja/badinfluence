"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { SectionHeader } from "@/components/section-header";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const FILTERS = ["ALL", "CLASSICS", "ANIME", "BRAINROT", "MEMES", "HIPHOP"];
const PAGE = 8;

export function Arsenal({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState("ALL");
  const [shown, setShown] = useState(PAGE);

  const filtered = useMemo(
    () => (filter === "ALL" ? products : products.filter((p) => p.collection === filter)),
    [products, filter]
  );
  const visible = filtered.slice(0, shown);

  const pick = (f: string) => {
    setFilter(f);
    setShown(PAGE);
  };

  return (
    <section className="py-[clamp(40px,8vw,96px)]">
      <div className="mx-auto max-w-[1440px] px-[clamp(16px,5vw,96px)]">
        <SectionHeader
          index="04"
          eyebrow="JUST DROPPED"
          title="THE FULL ARSENAL"
          meta={`${filtered.length} STYLES`}
        />

        {/* Filter chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => pick(f)}
              className={cn(
                "mono-label border px-4 py-2 transition-colors",
                filter === f
                  ? "border-venom bg-venom text-void"
                  : "border-smoke text-ash hover:border-bone hover:text-bone"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 md:grid-cols-4">
          {visible.map((p, i) => (
            <Reveal key={p.slug} i={i % 4}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>

        {shown < filtered.length && (
          <div className="mt-12 flex justify-center">
            <Button onClick={() => setShown((s) => s + PAGE)} variant="cult" size="lg">
              LOAD MORE — {filtered.length - shown} LEFT
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
