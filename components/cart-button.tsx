"use client";

import { ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart-store";

export function CartButton() {
  const { open, count } = useCart();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const n = mounted ? count() : 0;

  return (
    <button onClick={open} className="group flex items-center gap-2" aria-label="Open cart">
      <span className="mono-label hidden text-ash group-hover:text-bone sm:inline">CART</span>
      <span className="relative">
        <ShoppingBag className="size-5 text-bone" strokeWidth={1.5} />
        {n > 0 && (
          <span className="absolute -right-2 -top-2 flex size-4 items-center justify-center bg-venom font-mono text-[10px] font-bold text-void">
            {n}
          </span>
        )}
      </span>
    </button>
  );
}
