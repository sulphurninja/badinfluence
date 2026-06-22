"use client";

import { useState } from "react";
import { Gift } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/lib/utils";

const AMOUNTS = [1000, 2500, 5000, 10000];

export default function GiftCardsPage() {
  const [amount, setAmount] = useState(2500);

  return (
    <PageShell>
      <section className="mx-auto grid max-w-[1100px] gap-12 px-[clamp(16px,5vw,32px)] py-[clamp(40px,7vw,96px)] lg:grid-cols-2 lg:items-center">
        {/* Card visual */}
        <div className="relative flex aspect-[8/5] flex-col justify-between overflow-hidden border border-venom/40 bg-gradient-to-br from-ink to-void p-7">
          <div className="flex items-start justify-between">
            <Gift className="size-7 text-venom" strokeWidth={1.5} />
            <span className="mono-label text-ash">GIFT CARD</span>
          </div>
          <div>
            <p className="font-display text-3xl text-bone">BAD INFLUENCE</p>
            <p className="mono-label mt-1 text-venom">NOT FOR EVERYONE.</p>
          </div>
          <p className="font-display text-5xl text-bone">{formatINR(amount)}</p>
        </div>

        {/* Form */}
        <div>
          <p className="mono-label text-venom">THE PERFECT BAD INFLUENCE</p>
          <h1 className="mt-2 font-display text-[var(--text-display-2)] text-bone">GIFT CARDS</h1>
          <p className="mt-3 text-ash">give the gift of aura. delivered instantly by email. never expires.</p>

          <p className="mono-label mt-8 text-ash">CHOOSE AMOUNT</p>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {AMOUNTS.map((a) => (
              <button
                key={a}
                onClick={() => setAmount(a)}
                className={`mono-label h-14 border transition-colors ${amount === a ? "border-venom bg-venom text-void" : "border-smoke text-bone hover:border-bone"}`}
              >
                {formatINR(a)}
              </button>
            ))}
          </div>

          <div className="mt-4 space-y-3">
            <input placeholder="RECIPIENT EMAIL" className="mono-label h-12 w-full border border-smoke bg-transparent px-4 text-bone placeholder:text-ash/60 focus:border-venom focus:outline-none" />
            <input placeholder="A MESSAGE (OPTIONAL)" className="mono-label h-12 w-full border border-smoke bg-transparent px-4 text-bone placeholder:text-ash/60 focus:border-venom focus:outline-none" />
          </div>

          <Button variant="drop" size="block" className="mt-5">BUY GIFT CARD · {formatINR(amount)}</Button>
        </div>
      </section>
    </PageShell>
  );
}
