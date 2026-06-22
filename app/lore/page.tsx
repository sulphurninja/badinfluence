import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { BrandMarquee } from "@/components/brand-marquee";
import { Button } from "@/components/ui/button";

export default function LorePage() {
  return (
    <PageShell>
      {/* Manifesto hero */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden border-b border-smoke">
        <Image src="/collections/anime.png" alt="lore" fill priority sizes="100vw" className="object-cover object-[75%_center]" />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/60 to-void/30" />
        <div className="relative mx-auto w-full max-w-[1440px] px-[clamp(16px,5vw,96px)] py-14">
          <p className="mono-label text-venom">THE CANON</p>
          <h1 className="mt-4 max-w-[16ch] font-display text-[var(--text-display-1)] text-bone">
            WE DON&apos;T MAKE CLOTHES. WE MAKE AURA.
          </h1>
        </div>
      </section>

      {/* Body */}
      <section className="mx-auto max-w-[760px] px-[clamp(16px,5vw,32px)] py-[clamp(48px,8vw,112px)]">
        <div className="space-y-8 text-lg leading-relaxed text-bone/85">
          <p><span className="font-display text-5xl text-venom">B</span>AD INFLUENCE started as a group chat and a refusal to be mid. while everyone chased trends, we built a uniform for the people writing their villain arc in real time.</p>
          <p>every drop is canon. every piece is a chapter. you don&apos;t buy a hoodie — you buy evidence of who you&apos;re becoming. confidence before proof. delusion that came true.</p>
          <p>we make once. we never restock. because the people who got it early were paying attention, and attention is the rarest currency on the internet.</p>
          <p className="font-display text-2xl text-bone">the algorithm sent you here for a reason. don&apos;t waste it.</p>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-4 border-y border-smoke py-8 text-center">
          {[["EST.", "2024"], ["MEMBERS", "12,408"], ["RESTOCKS", "ZERO"]].map(([a, b]) => (
            <div key={a}>
              <p className="font-display text-3xl text-venom">{b}</p>
              <p className="mono-label mt-1 text-ash">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <BrandMarquee text="MADE ONCE · WORN FOREVER" variant="outline" />

      <section className="px-[clamp(16px,5vw,96px)] py-[clamp(40px,6vw,72px)] text-center">
        <Button asChild variant="drop" size="lg"><Link href="/collections">ENTER THE STORY →</Link></Button>
      </section>
    </PageShell>
  );
}
