import Link from "next/link";
import { AnnouncementBar } from "@/components/announcement-bar";
import { SiteNav } from "@/components/site-nav";
import { FlashStrip } from "@/components/flash-strip";
import { HeroCarousel } from "@/components/hero-carousel";
import { BrandMarquee } from "@/components/brand-marquee";
import { PressStrip } from "@/components/press-strip";
import { TrustBar } from "@/components/trust-bar";
import { Reveal } from "@/components/motion/reveal";
import { Countdown } from "@/components/countdown";
import { SectionHeader } from "@/components/section-header";
import { CollectionRail } from "@/components/collection-rail";
import { ProductCarousel } from "@/components/product-carousel";
import { Arsenal } from "@/components/arsenal";
import { CouponTicket } from "@/components/coupon-ticket";
import { Editorial } from "@/components/editorial";
import { UgcWall } from "@/components/ugc-wall";
import { ReviewWall } from "@/components/review-wall";
import { Newsletter } from "@/components/newsletter";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { NEXT_DROP, remaining } from "@/lib/data";
import { getAllProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await getAllProducts();
  const trending = products.filter((p) => p.badge === "BESTSELLER" || p.rating >= 4.8).slice(0, 8);
  const sellingFast = [...products].sort((a, b) => remaining(a) - remaining(b)).slice(0, 6);

  return (
    <>
      <AnnouncementBar />
      <SiteNav />
      <FlashStrip />

      <main>
        <HeroCarousel />

        <TrustBar />

        {/* 01 — TRENDING */}
        <section id="shop" className="scroll-mt-20 py-[clamp(40px,8vw,96px)]">
          <div className="mx-auto max-w-[1440px] px-[clamp(16px,5vw,96px)]">
            <Reveal>
              <SectionHeader index="01" eyebrow="⚡ TRENDING NOW" title="SHOP THE HYPE" href="/collections" />
            </Reveal>
            <Reveal i={1} className="mt-8">
              <ProductCarousel products={trending} />
            </Reveal>
          </div>
        </section>

        <BrandMarquee text="NOT FOR EVERYONE" variant="venom" />

        {/* 02 — COLLECTIONS */}
        <div id="collections" className="scroll-mt-20">
          <CollectionRail />
        </div>

        <PressStrip />

        {/* 03 — SELLING FAST + drop countdown */}
        <section className="border-y border-smoke bg-ink py-[clamp(40px,8vw,96px)]">
          <div className="mx-auto max-w-[1440px] px-[clamp(16px,5vw,96px)]">
            <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeader index="03" eyebrow="🔥 SELLING FAST — DON'T SLEEP" title="ALMOST GONE" accent="siren" className="!flex-col !items-start" />
              <div className="shrink-0 border border-smoke p-4 lg:text-right">
                <p className="mono-label mb-2 text-ash">NEXT DROP · {NEXT_DROP.name}</p>
                <Countdown iso={NEXT_DROP.at} />
              </div>
            </Reveal>
            <div className="mt-8">
              <ProductCarousel products={sellingFast} />
            </div>
          </div>
        </section>

        {/* 04 — FULL ARSENAL (filter + load more) */}
        <Arsenal products={products} />

        {/* COUPON TICKET */}
        <CouponTicket />

        {/* EDITORIAL */}
        <Editorial />

        {/* 05 — UGC WALL */}
        <UgcWall products={products} />

        {/* 06 — REVIEWS */}
        <ReviewWall products={products} />

        <div id="join"><Newsletter /></div>
      </main>

      <SiteFooter />

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-smoke bg-void/90 p-3 backdrop-blur md:hidden">
        <Button asChild variant="drop" size="block"><Link href="#shop">SHOP THE DROP — 20% OFF</Link></Button>
      </div>
    </>
  );
}
