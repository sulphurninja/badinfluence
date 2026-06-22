import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

/** Cinematic full-bleed lookbook moment — breaks the product-grid rhythm, adds aura. */
export function Editorial() {
  return (
    <section className="relative min-h-[80vh] overflow-hidden border-y border-smoke">
      <Image
        src="/collections/hero.png"
        alt="BAD INFLUENCE lookbook"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-void/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-void/80 to-transparent" />

      <div className="relative mx-auto flex min-h-[80vh] max-w-[1440px] flex-col justify-center gap-6 px-[clamp(16px,5vw,96px)] py-20">
        <p className="mono-label text-venom">THE MANIFESTO · CHAPTER 01</p>
        <h2 className="max-w-[16ch] font-display text-[clamp(2.5rem,8vw,7rem)] leading-[0.85] text-bone">
          NOT FOR<br />EVERYONE.
        </h2>
        <p className="max-w-[44ch] text-lg leading-relaxed text-bone/80">
          We don&apos;t make clothes for the timeline. We make armor for the ones building their own arc.
          Made once. Never restocked. If you know, you know.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="drop" size="lg">
            <Link href="/lore">READ THE LORE →</Link>
          </Button>
          <Button asChild variant="cult" size="lg">
            <Link href="/collections">VIEW THE LOOKBOOK</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
