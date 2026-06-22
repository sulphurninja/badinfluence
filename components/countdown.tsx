"use client";

import { useEffect, useState } from "react";

function diff(target: number) {
  const ms = Math.max(0, target - Date.now());
  return {
    d: Math.floor(ms / 86400000),
    h: Math.floor((ms / 3600000) % 24),
    m: Math.floor((ms / 60000) % 60),
    s: Math.floor((ms / 1000) % 60),
    live: ms === 0,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export function Countdown({ iso, className = "" }: { iso: string; className?: string }) {
  const target = new Date(iso).getTime();
  const [t, setT] = useState(() => diff(target));

  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  if (t.live) {
    return <span className={`font-display text-venom ${className}`}>LIVE NOW</span>;
  }

  const units: [number, string][] = [
    [t.d, "DAYS"],
    [t.h, "HRS"],
    [t.m, "MIN"],
    [t.s, "SEC"],
  ];

  return (
    <div className={`flex items-end gap-3 font-mono tabular-nums ${className}`}>
      {units.map(([v, label], i) => (
        <div key={label} className="flex items-end gap-3">
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold leading-none text-bone sm:text-5xl">{pad(v)}</span>
            <span className="mono-label mt-1 text-ash">{label}</span>
          </div>
          {i < units.length - 1 && <span className="pb-5 text-2xl text-smoke sm:text-4xl">:</span>}
        </div>
      ))}
    </div>
  );
}
