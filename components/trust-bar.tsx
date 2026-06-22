import { Truck, RotateCcw, ShieldCheck, Star } from "lucide-react";

const PAYMENTS = ["UPI", "VISA", "MASTERCARD", "GPay", "PayTM", "COD"];

const GUARANTEES = [
  { icon: Truck, a: "FREE EXPRESS SHIP", b: "ON ORDERS OVER ₹2,999" },
  { icon: RotateCcw, a: "7-DAY EASY RETURNS", b: "NO QUESTIONS ASKED" },
  { icon: ShieldCheck, a: "100% SECURE CHECKOUT", b: "UPI · CARDS · COD" },
];

export function TrustBar() {
  return (
    <section className="border-b border-smoke bg-ink">
      <div className="mx-auto max-w-[1440px] px-[clamp(16px,5vw,96px)]">
        {/* Guarantees */}
        <div className="grid grid-cols-1 divide-y divide-smoke sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {GUARANTEES.map(({ icon: Icon, a, b }) => (
            <div key={a} className="flex items-center justify-center gap-3 py-4 sm:py-5">
              <Icon className="size-5 shrink-0 text-venom" strokeWidth={1.5} />
              <div className="leading-tight">
                <p className="mono-label text-bone">{a}</p>
                <p className="mono-label text-ash">{b}</p>
              </div>
            </div>
          ))}
        </div>
        {/* Rating + payments */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-smoke py-4 sm:flex-row">
          <span className="flex items-center gap-2">
            <span className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3.5 fill-venom text-venom" />
              ))}
            </span>
            <span className="mono-label text-bone">4.9/5 — RATED BY 2,147 VERIFIED BUYERS</span>
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {PAYMENTS.map((p) => (
              <span key={p} className="mono-label border border-smoke px-2.5 py-1 text-ash">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
