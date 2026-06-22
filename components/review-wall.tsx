import Image from "next/image";
import { Star, BadgeCheck, Quote } from "lucide-react";
import type { Product } from "@/lib/data";
import { SectionHeader } from "@/components/section-header";

const REVIEWS = [
  { who: "Aarav M.", handle: "VERIFIED BUYER", stars: 5, text: "Quality is genuinely insane for the price. Heavyweight, premium, fits oversized exactly like described. Got 3 compliments day one." },
  { who: "Zoya K.", handle: "VERIFIED BUYER", stars: 5, text: "Was scared it'd be another hype brand with mid quality. Nope. This is the real deal. Already ordered two more." },
  { who: "Kabir R.", handle: "VERIFIED BUYER", stars: 5, text: "Shipping was stupid fast and the packaging alone is a flex. The fit is the cleanest in my rotation rn." },
  { who: "Ananya S.", handle: "VERIFIED BUYER", stars: 4, text: "Obsessed with the prints. Sized down one as suggested and it's perfect. Cult approved fr." },
  { who: "Dev P.", handle: "VERIFIED BUYER", stars: 5, text: "Sold out before I could grab the hoodie last drop. Set an alarm this time. Worth every rupee." },
  { who: "Ira N.", handle: "VERIFIED BUYER", stars: 5, text: "The fabric feels like it costs 3x. This is the only brand I trust for streetwear now." },
];

export function ReviewWall({ products }: { products: Product[] }) {
  return (
    <section className="border-y border-smoke bg-ink py-[clamp(40px,8vw,96px)]">
      <div className="mx-auto max-w-[1440px] px-[clamp(16px,5vw,96px)]">
        <SectionHeader
          index="06"
          eyebrow="DON'T TAKE OUR WORD FOR IT"
          title="2,147 FIVE-STAR REVIEWS"
          meta="★ 4.9 AVERAGE"
        />
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <div key={r.who} className="flex flex-col gap-3 border border-smoke bg-void p-5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className={`size-3.5 ${s < r.stars ? "fill-venom text-venom" : "text-smoke"}`} />
                  ))}
                </span>
                <Quote className="size-5 text-smoke" />
              </div>
              <p className="flex-1 text-sm leading-relaxed text-bone/85">&ldquo;{r.text}&rdquo;</p>
              <div className="flex items-center gap-3 border-t border-smoke pt-3">
                <span className="relative size-9 shrink-0 overflow-hidden border border-smoke">
                  <Image src={products[i % products.length].image} alt="" fill sizes="36px" className="object-cover" />
                </span>
                <div className="leading-tight">
                  <p className="font-display text-sm text-bone">{r.who}</p>
                  <p className="mono-label flex items-center gap-1 text-venom"><BadgeCheck className="size-3" /> {r.handle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
