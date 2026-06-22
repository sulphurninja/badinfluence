import { AnnouncementBar } from "@/components/announcement-bar";
import { SiteNav } from "@/components/site-nav";
import { FlashStrip } from "@/components/flash-strip";
import { TrustBar } from "@/components/trust-bar";
import { CollectionRail } from "@/components/collection-rail";
import { Arsenal } from "@/components/arsenal";
import { ReviewWall } from "@/components/review-wall";
import { HypeBand } from "@/components/hype-band";
import { SiteFooter } from "@/components/site-footer";
import { getAllProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function CollectionsIndex() {
  const products = await getAllProducts();
  return (
    <>
      <AnnouncementBar />
      <SiteNav />
      <FlashStrip />
      <main className="pb-24 md:pb-0">
        <section className="border-b border-smoke px-[clamp(16px,5vw,96px)] py-[clamp(32px,6vw,72px)]">
          <p className="mono-label text-venom">EVERY ARC. EVERY VIBE.</p>
          <h1 className="mt-2 font-display text-[var(--text-display-1)] text-bone">COLLECTIONS</h1>
          <p className="mt-4 max-w-[52ch] text-base text-ash sm:text-lg">
            four worlds. one cult. every piece made once and never restocked — pick your poison before it&apos;s gone.
          </p>
        </section>

        <TrustBar />
        <CollectionRail />
        <Arsenal products={products} />
        <ReviewWall products={products} />
        <HypeBand />
      </main>
      <SiteFooter />
    </>
  );
}
