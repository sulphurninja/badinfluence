"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { PRODUCTS } from "@/lib/data";

const CITIES = ["MUMBAI", "DELHI", "BENGALURU", "PUNE", "HYDERABAD", "KOLKATA", "JAIPUR", "CHENNAI"];
const NAMES = ["AARAV", "DIYA", "KABIR", "ANANYA", "VIVAAN", "ISHAAN", "MYRA", "REYANSH", "SARA"];

type Toast = { name: string; city: string; product: string; image: string; mins: number };

const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

export function PurchaseTicker() {
  const [toast, setToast] = useState<Toast | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    let alive = true;
    const cycle = () => {
      const p = pick(PRODUCTS);
      if (!alive) return;
      setToast({ name: pick(NAMES), city: pick(CITIES), product: p.name, image: p.image, mins: 1 + Math.floor(Math.random() * 12) });
      setShow(true);
      setTimeout(() => alive && setShow(false), 4500);
    };
    const first = setTimeout(cycle, 3500);
    const interval = setInterval(cycle, 9000);
    return () => {
      alive = false;
      clearTimeout(first);
      clearInterval(interval);
    };
  }, []);

  if (!toast) return null;

  return (
    <div
      className={`fixed bottom-20 left-4 z-30 flex max-w-[300px] items-center gap-3 border border-smoke bg-ink/95 p-2.5 backdrop-blur transition-all duration-500 md:bottom-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <div className="relative size-11 shrink-0 overflow-hidden border border-smoke">
        <Image src={toast.image} alt="" fill sizes="44px" className="object-cover" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-xs text-bone">
          <span className="font-semibold">{toast.name}</span> in {toast.city} just copped
        </p>
        <p className="mono-label truncate text-venom">{toast.product}</p>
        <p className="mono-label text-ash">{toast.mins} MIN AGO · VERIFIED</p>
      </div>
    </div>
  );
}
