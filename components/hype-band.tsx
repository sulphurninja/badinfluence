import Link from "next/link";
import { Star, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Reusable conversion CTA band for the bottom of pages. */
export function HypeBand({
  eyebrow = "DROP WEEK — 20% OFF EVERYTHING",
  title = "DON'T THINK. JUST COP.",
  sub = "made once. never restocked. when it's gone, it's gone forever.",
  ctaLabel = "SHOP THE DROP →",
  ctaHref = "/collections",
  variant = "venom",
}: {
  eyebrow?: string;
  title?: string;
  sub?: string;
  ctaLabel?: string;
  ctaHref?: string;
  variant?: "venom" | "ink";
}) {
  const isVenom = variant === "venom";
  return (
    <section className={cn("py-[clamp(40px,8vw,88px)]", isVenom ? "bg-venom text-void" : "border-y border-smoke bg-ink text-bone")}>
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-5 px-[clamp(16px,5vw,96px)] text-center">
        <p className={cn("mono-label flex items-center gap-1.5 font-bold", isVenom ? "text-void" : "text-venom")}>
          <Zap className={cn("size-3.5", isVenom && "fill-void")} /> {eyebrow}
        </p>
        <h2 className="max-w-[20ch] font-display text-[clamp(2rem,6vw,4.5rem)] leading-[0.92]">{title}</h2>
        <p className={cn("mono-label max-w-[44ch] font-semibold", isVenom ? "text-void/80" : "text-ash")}>{sub}</p>
        <Button
          asChild
          variant={isVenom ? "cult" : "drop"}
          size="lg"
          className={cn(isVenom && "border-void text-void hover:bg-void hover:text-venom")}
        >
          <Link href={ctaHref}>{ctaLabel}</Link>
        </Button>
        <span className={cn("flex items-center gap-2", isVenom ? "text-void" : "text-bone")}>
          <span className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={cn("size-3.5", isVenom ? "fill-void text-void" : "fill-venom text-venom")} />
            ))}
          </span>
          <span className="mono-label font-bold">4.9 · 48,000+ SHIPPED · TRUSTED BY THE CULT</span>
        </span>
      </div>
    </section>
  );
}
