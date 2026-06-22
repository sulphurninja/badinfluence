"use client";

import { useEffect, useState } from "react";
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

export function FlashStrip() {
  const { h, m, s } = useCountdown(FLASH_OFFER.endsAt);

  return (
    <div className="border-y border-venom/30 bg-venom text-void">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-center gap-2 px-4 py-2.5 text-center sm:flex-row sm:gap-4">
        <span className="mono-label font-bold">⚡ {FLASH_OFFER.copy}</span>
        <span className="mono-label rounded-none border border-void px-2 py-1 font-bold">
          CODE: {FLASH_OFFER.code}
        </span>
        <span className="mono-label font-bold tabular-nums">
          ENDS IN {h}:{m}:{s}
        </span>
      </div>
    </div>
  );
}
