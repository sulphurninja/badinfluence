"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X, Plus, Minus, Lock } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { FLASH_OFFER } from "@/lib/data";
import { formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function CartDrawer() {
  const { lines, isOpen, close, remove, setQty, subtotal } = useCart();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const total = subtotal();
  const toFree = Math.max(0, FLASH_OFFER.freeShipOver - total);
  const pct = Math.min(100, Math.round((total / FLASH_OFFER.freeShipOver) * 100));

  return (
    <>
      {/* Scrim */}
      <div
        onClick={close}
        className={`fixed inset-0 z-50 bg-void/70 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      {/* Panel */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-smoke bg-ink transition-transform duration-300 ease-[var(--ease-out-expo)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-smoke p-5">
          <h2 className="font-display text-2xl text-bone">THE LOOT</h2>
          <button onClick={close} aria-label="Close cart" className="text-ash hover:text-bone">
            <X className="size-5" />
          </button>
        </header>

        {/* Free shipping progress */}
        <div className="border-b border-smoke px-5 py-4">
          {toFree > 0 ? (
            <p className="mono-label text-bone">
              <span className="text-venom">{formatINR(toFree)}</span> TO FREE SHIPPING
            </p>
          ) : (
            <p className="mono-label text-venom">FREE SHIPPING UNLOCKED.</p>
          )}
          <div className="mt-2 h-1.5 w-full bg-smoke">
            <div className="h-full bg-venom transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
        </div>

        {/* Lines */}
        <div className="flex-1 overflow-y-auto p-5">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-3xl text-bone">EMPTY.</p>
              <p className="mt-2 max-w-[24ch] text-sm text-ash">
                nothing here yet. that&apos;s a you problem.
              </p>
              <Button onClick={close} variant="drop" className="mt-6">SHOP THE DROP</Button>
            </div>
          ) : (
            <ul className="space-y-4">
              {lines.map((l) => (
                <li key={`${l.slug}-${l.size}`} className="flex gap-3">
                  <div className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden border border-smoke">
                    <Image src={l.image} alt={l.name} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-sm leading-tight text-bone">{l.name}</h3>
                      <button
                        onClick={() => remove(l.slug, l.size)}
                        className="mono-label text-ash hover:text-siren"
                        aria-label="Remove"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                    <p className="mono-label mt-1 text-ash">SIZE {l.size}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center border border-smoke">
                        <button onClick={() => setQty(l.slug, l.size, l.qty - 1)} className="p-1.5 text-ash hover:text-bone" aria-label="Decrease">
                          <Minus className="size-3" />
                        </button>
                        <span className="w-7 text-center font-mono text-sm text-bone">{l.qty}</span>
                        <button onClick={() => setQty(l.slug, l.size, l.qty + 1)} className="p-1.5 text-ash hover:text-bone" aria-label="Increase">
                          <Plus className="size-3" />
                        </button>
                      </div>
                      <span className="mono-label text-bone">{formatINR(l.price * l.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {lines.length > 0 && (
          <footer className="border-t border-smoke p-5">
            <div className="flex items-center justify-between">
              <span className="mono-label text-ash">SUBTOTAL</span>
              <span className="font-display text-2xl text-bone">{formatINR(total)}</span>
            </div>
            <p className="mono-label mt-1 text-venom">CODE {FLASH_OFFER.code} APPLIED AT CHECKOUT — 20% OFF</p>
            <Button variant="drop" size="block" className="mt-4">
              <Lock className="size-4" /> SECURE CHECKOUT
            </Button>
            <p className="mono-label mt-3 text-center text-ash">UPI · CARDS · WALLETS · COD</p>
          </footer>
        )}
      </aside>
    </>
  );
}
