"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Menu, X, ArrowRight } from "lucide-react";

const LINKS: [string, string][] = [
  ["SHOP ALL", "/collections"],
  ["DROPS", "/drops"],
  ["THE CULT", "/cult"],
  ["LORE", "/lore"],
];

const COLLECTIONS: [string, string][] = [
  ["CLASSICS", "/collections/classics"],
  ["ANIME", "/collections/anime"],
  ["BRAINROT", "/collections/brainrot"],
  ["MEMES", "/collections/memes"],
  ["HIPHOP", "/collections/hiphop"],
];

const SECONDARY: [string, string][] = [
  ["My Account", "/account"],
  ["Search", "/search"],
  ["Shipping", "/shipping"],
  ["Returns", "/returns"],
  ["Size Guide", "/size-guide"],
  ["Contact", "/contact"],
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Close on route changes is handled by onClick on each link.
  const overlay = open ? (
    <div className="fixed inset-0 z-[100] flex flex-col bg-void md:hidden">
          <div className="flex h-16 items-center justify-between border-b border-smoke px-[clamp(16px,5vw,96px)]">
            <span className="mono-label text-venom">BAD INFLUENCE</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-bone hover:text-venom">
              <X className="size-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-[clamp(16px,5vw,96px)] py-6">
            <nav className="flex flex-col">
              {LINKS.map(([label, href]) => (
                <Link key={label} href={href} onClick={() => setOpen(false)}
                  className="group flex items-center justify-between border-b border-smoke py-4">
                  <span className="font-display text-4xl text-bone group-hover:text-venom">{label}</span>
                  <ArrowRight className="size-5 text-ash group-hover:text-venom" />
                </Link>
              ))}
            </nav>

            <p className="mono-label mt-8 text-ash">COLLECTIONS</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {COLLECTIONS.map(([label, href]) => (
                <Link key={label} href={href} onClick={() => setOpen(false)}
                  className="mono-label border border-smoke px-3 py-3 text-bone hover:border-venom hover:text-venom">
                  {label}
                </Link>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-2">
              {SECONDARY.map(([label, href]) => (
                <Link key={label} href={href} onClick={() => setOpen(false)}
                  className="py-1.5 text-sm text-ash hover:text-venom">{label}</Link>
              ))}
            </div>
          </div>

          <div className="border-t border-smoke px-[clamp(16px,5vw,96px)] py-4">
            <Link href="/cult" onClick={() => setOpen(false)}
              className="mono-label flex w-full items-center justify-center bg-venom py-4 font-bold text-void">
              JOIN THE CULT — 10% OFF →
            </Link>
          </div>
    </div>
  ) : null;

  return (
    <>
      <button onClick={() => setOpen(true)} aria-label="Open menu" className="text-bone hover:text-venom md:hidden">
        <Menu className="size-6" strokeWidth={1.5} />
      </button>
      {mounted && overlay ? createPortal(overlay, document.body) : null}
    </>
  );
}
