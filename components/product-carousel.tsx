"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { type Product } from "@/lib/data";
import { ProductCard } from "@/components/product-card";

export function ProductCarousel({ products }: { products: Product[] }) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 720), behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div className="absolute -top-14 right-0 hidden gap-2 sm:flex">
        <button onClick={() => scroll(-1)} aria-label="Previous" className="flex size-10 items-center justify-center border border-smoke text-bone transition-colors hover:border-venom hover:text-venom">
          <ChevronLeft className="size-5" />
        </button>
        <button onClick={() => scroll(1)} aria-label="Next" className="flex size-10 items-center justify-center border border-smoke text-bone transition-colors hover:border-venom hover:text-venom">
          <ChevronRight className="size-5" />
        </button>
      </div>

      <div
        ref={ref}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((p) => (
          <div key={p.slug} className="w-[68vw] shrink-0 snap-start sm:w-[300px]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
