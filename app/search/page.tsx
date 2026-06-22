"use client";

import { useMemo, useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { ProductCard } from "@/components/product-card";
import { PRODUCTS } from "@/lib/data";

export default function SearchPage() {
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return PRODUCTS;
    return PRODUCTS.filter(
      (p) => p.name.toLowerCase().includes(t) || p.collection.toLowerCase().includes(t) || p.hook.toLowerCase().includes(t)
    );
  }, [q]);

  return (
    <PageShell>
      <section className="border-b border-smoke px-[clamp(16px,5vw,96px)] py-[clamp(32px,5vw,64px)]">
        <p className="mono-label text-venom">FIND YOUR NEXT FIT</p>
        <h1 className="mt-2 font-display text-[var(--text-display-2)] text-bone">SEARCH</h1>
        <div className="mt-6 flex items-center gap-3 border border-smoke px-4 focus-within:border-venom">
          <SearchIcon className="size-5 text-ash" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="try 'hoodie', 'anime', 'memes'…"
            className="mono-label h-14 w-full bg-transparent text-bone placeholder:text-ash/60 focus:outline-none"
          />
        </div>
      </section>

      <section className="px-[clamp(16px,5vw,96px)] py-[clamp(40px,6vw,72px)]">
        <p className="mono-label mb-8 text-ash">{results.length} RESULT{results.length === 1 ? "" : "S"}{q && ` FOR "${q.toUpperCase()}"`}</p>
        {results.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-4xl text-bone">EVEN THE ALGORITHM&apos;S CONFUSED.</p>
            <p className="mt-3 text-ash">try a different word, champ.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
            {results.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
}
