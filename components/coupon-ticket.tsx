"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Copy, Check, Ticket } from "lucide-react";
import { FLASH_OFFER } from "@/lib/data";

const pad = (n: number) => String(n).padStart(2, "0");

function useCountdown(iso: string) {
  const target = new Date(iso).getTime();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const ms = Math.max(0, target - now);
  return {
    h: pad(Math.floor(ms / 3600000)),
    m: pad(Math.floor((ms / 60000) % 60)),
    s: pad(Math.floor((ms / 1000) % 60)),
  };
}

export function CouponTicket() {
  const { h, m, s } = useCountdown(FLASH_OFFER.endsAt);
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(FLASH_OFFER.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section className="bg-venom py-[clamp(40px,8vw,80px)] text-void">
      <div className="mx-auto max-w-[1440px] px-[clamp(16px,5vw,96px)]">
        <div className="mx-auto flex max-w-3xl flex-col items-stretch overflow-hidden border-2 border-void bg-venom md:flex-row">
          {/* Stub */}
          <div className="flex flex-col items-center justify-center gap-1 border-b-2 border-dashed border-void p-6 md:border-b-0 md:border-r-2 md:p-8">
            <Ticket className="size-7" />
            <p className="font-display text-5xl leading-none">20%</p>
            <p className="mono-label font-bold">OFF EVERYTHING</p>
          </div>
          {/* Body */}
          <div className="flex flex-1 flex-col justify-center gap-4 p-6 text-center md:p-8 md:text-left">
            <div>
              <p className="mono-label font-bold">FIRST ORDER? WELCOME TO THE CULT.</p>
              <h2 className="mt-1 font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[0.95]">
                CLAIM YOUR DROP-WEEK CODE
              </h2>
            </div>
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <button
                onClick={copy}
                className="mono-label flex w-full items-center justify-between gap-3 border-2 border-dashed border-void bg-void/5 px-4 py-3 font-bold transition-colors hover:bg-void hover:text-venom sm:w-auto"
              >
                <span className="text-lg tracking-[0.2em]">{FLASH_OFFER.code}</span>
                {copied ? <Check className="size-5" /> : <Copy className="size-5" />}
              </button>
              <span className="mono-label font-bold tabular-nums">EXPIRES IN {h}:{m}:{s}</span>
            </div>
            <p className="mono-label font-semibold">
              {copied ? "COPIED — PASTE AT CHECKOUT ✦" : "TAP THE CODE TO COPY · "}
              {!copied && (
                <Link href="/collections" className="underline underline-offset-2">START SHOPPING →</Link>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
