"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = {
  slug: string;
  name: string;
  price: number;
  image: string;
  size: string;
  qty: number;
};

type CartState = {
  lines: CartLine[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (line: Omit<CartLine, "qty">, qty?: number) => void;
  remove: (slug: string, size: string) => void;
  setQty: (slug: string, size: string, qty: number) => void;
  count: () => number;
  subtotal: () => number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      isOpen: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      add: (line, qty = 1) =>
        set((s) => {
          const i = s.lines.findIndex((l) => l.slug === line.slug && l.size === line.size);
          const lines = [...s.lines];
          if (i >= 0) lines[i] = { ...lines[i], qty: lines[i].qty + qty };
          else lines.push({ ...line, qty });
          return { lines, isOpen: true };
        }),
      remove: (slug, size) =>
        set((s) => ({ lines: s.lines.filter((l) => !(l.slug === slug && l.size === size)) })),
      setQty: (slug, size, qty) =>
        set((s) => ({
          lines: s.lines
            .map((l) => (l.slug === slug && l.size === size ? { ...l, qty: Math.max(0, qty) } : l))
            .filter((l) => l.qty > 0),
        })),
      count: () => get().lines.reduce((n, l) => n + l.qty, 0),
      subtotal: () => get().lines.reduce((n, l) => n + l.price * l.qty, 0),
    }),
    { name: "bi-cart" }
  )
);
