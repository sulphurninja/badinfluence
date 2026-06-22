import Image from "next/image";
import Link from "next/link";
import { PageShell, PageHero } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/lib/data";

export default function SoldOutPage() {
  const archive = PRODUCTS.slice(0, 8);
  const times = ["4 MIN", "11 MIN", "27 MIN", "2 HRS", "9 MIN", "44 MIN", "1 HR", "6 MIN"];

  return (
    <PageShell>
      <PageHero
        eyebrow="THE GRAVEYARD"
        title="SOLD OUT ARCHIVE"
        sub="gone forever. no restocks. let this be a lesson — when it drops, you move."
      />
      <section className="px-[clamp(16px,5vw,96px)] py-[clamp(40px,6vw,72px)]">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {archive.map((p, i) => (
            <div key={p.slug} className="group relative aspect-[4/5] overflow-hidden border border-smoke">
              <Image src={p.image} alt={p.name} fill sizes="25vw" className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0" />
              <div className="absolute inset-0 bg-void/55" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                <span className="mono-label rotate-[-6deg] border-2 border-siren px-3 py-1.5 font-bold text-siren">SOLD OUT</span>
                <h3 className="mt-4 font-display text-lg text-bone">{p.name}</h3>
                <p className="mono-label mt-1 text-ash">GONE IN {times[i]}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 border border-venom/30 bg-ink p-8 text-center">
          <h3 className="font-display text-3xl text-bone">STOP MISSING OUT</h3>
          <Button asChild variant="drop" size="lg" className="mt-6"><Link href="/cult">GET EARLY ACCESS →</Link></Button>
        </div>
      </section>
    </PageShell>
  );
}
