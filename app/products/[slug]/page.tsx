import { notFound } from "next/navigation";
import { AnnouncementBar } from "@/components/announcement-bar";
import { SiteNav } from "@/components/site-nav";
import { FlashStrip } from "@/components/flash-strip";
import { ProductDetail } from "@/components/product-detail";
import { ProductCard } from "@/components/product-card";
import { SectionHeader } from "@/components/section-header";
import { PressStrip } from "@/components/press-strip";
import { HypeBand } from "@/components/hype-band";
import { SiteFooter } from "@/components/site-footer";
import { getAllProducts, getProductBySlug } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const all = await getAllProducts();
  const related = all.filter((p) => p.collection === product.collection && p.slug !== product.slug);
  const fill = all.filter((p) => p.slug !== product.slug && !related.includes(p));
  const complete = [...related, ...fill].slice(0, 4);

  return (
    <>
      <AnnouncementBar />
      <SiteNav />
      <FlashStrip />
      <main className="pb-24 lg:pb-0">
        <ProductDetail product={product} />

        <PressStrip />

        <section className="border-t border-smoke py-[clamp(40px,8vw,96px)]">
          <div className="mx-auto max-w-[1440px] px-[clamp(16px,5vw,96px)]">
            <SectionHeader index="+" eyebrow="STYLED BY THE CULT" title="COMPLETE THE FIT" href={`/collections/${product.collection.toLowerCase()}`} hrefLabel="SHOP COLLECTION" />
            <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 md:grid-cols-4">
              {complete.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>

        <HypeBand
          variant="ink"
          eyebrow="USE CODE VILLAIN20 AT CHECKOUT"
          title="ADD IT BEFORE IT'S GONE"
          sub="this piece is selling fast and won't be restocked. secure yours now."
          ctaLabel="BACK TO THE DROP →"
        />
      </main>
      <SiteFooter />
    </>
  );
}
