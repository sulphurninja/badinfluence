import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Eye, Flame } from "lucide-react";
import { AnnouncementBar } from "@/components/announcement-bar";
import { SiteNav } from "@/components/site-nav";
import { FlashStrip } from "@/components/flash-strip";
import { TrustBar } from "@/components/trust-bar";
import { ProductCard } from "@/components/product-card";
import { SectionHeader } from "@/components/section-header";
import { Reveal } from "@/components/motion/reveal";
import { HypeBand } from "@/components/hype-band";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { getAllProducts, getCollections } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collections = await getCollections();
  const collection = collections.find((c) => c.slug === slug);
  if (!collection) notFound();

  const all = await getAllProducts();
  const items = all.filter((p) => p.collection === collection.name);
  const grid = items.length ? items : all;

  // Deterministic hype stats (stable across SSR/CSR)
  const viewing = 80 + (collection.name.length * 17) % 160;
  const soldToday = 30 + (collection.name.length * 11) % 70;

  return (
    <>
      <AnnouncementBar />
      <SiteNav />
      <FlashStrip />
      <main className="pb-24 md:pb-0">
        <section className="relative flex min-h-[68vh] items-end overflow-hidden border-b border-smoke sm:min-h-[72vh]">
          <Image src={collection.image} alt={collection.name} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-void via-void/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-void to-transparent" />
          <div className="relative mx-auto w-full max-w-[1440px] px-[clamp(16px,5vw,96px)] py-12">
            <p className="mono-label text-venom">{collection.tagline}</p>
            <h1 className="mt-2 font-display text-[clamp(2.75rem,11vw,9rem)] text-bone">{collection.name}</h1>
            <p className="mt-3 max-w-[40ch] text-base text-ash sm:text-lg">{collection.description}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="mono-label flex items-center gap-1.5 text-venom"><Eye className="size-3.5" /> {viewing} VIEWING NOW</span>
              <span className="mono-label flex items-center gap-1.5 text-siren"><Flame className="size-3.5" /> {soldToday} SOLD TODAY</span>
              <span className="mono-label text-ash">{grid.length} STYLES · LIMITED</span>
            </div>
            <Button asChild variant="drop" size="lg" className="mt-6"><Link href="#pieces">SHOP THE COLLECTION</Link></Button>
          </div>
        </section>

        <TrustBar />

        <section id="pieces" className="scroll-mt-20 py-[clamp(40px,8vw,96px)]">
          <div className="mx-auto max-w-[1440px] px-[clamp(16px,5vw,96px)]">
            <Reveal>
              <SectionHeader index="01" eyebrow={`${collection.name} — THE DROP`} title="THE PIECES" meta={`${grid.length} STYLES · LIMITED`} />
            </Reveal>
            <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 md:grid-cols-4">
              {grid.map((p, i) => (
                <Reveal key={p.slug} i={i % 4}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <HypeBand
          eyebrow={`${collection.name} IS SELLING FAST`}
          title="MISS IT AND COPE FOREVER"
          sub="every piece is made once. when this collection sells through, it's archived for good."
        />
      </main>
      <SiteFooter />
    </>
  );
}
