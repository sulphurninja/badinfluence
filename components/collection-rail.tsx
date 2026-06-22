import Image from "next/image";
import Link from "next/link";
import { COLLECTIONS } from "@/lib/data";

export function CollectionRail() {
  return (
    <section className="py-[clamp(48px,10vw,128px)]">
      <div className="mx-auto max-w-[1440px] px-[clamp(16px,5vw,96px)]">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mono-label text-venom">PICK YOUR POISON</p>
            <h2 className="mt-2 font-display text-[var(--text-display-2)] text-bone">COLLECTIONS</h2>
          </div>
          <Link href="/collections" className="mono-label text-ash transition-colors hover:text-venom">
            VIEW ALL →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COLLECTIONS.map((c) => (
            <Link
              key={c.slug}
              href={`/collections/${c.slug}`}
              className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden border border-smoke"
            >
              <Image
                src={c.image}
                alt={c.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-[600ms] ease-[var(--ease-out-expo)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent" />

              <div className="relative p-5">
                <p className="mono-label text-venom">{c.tagline}</p>
                <h3 className="mt-1 font-display text-3xl text-bone">{c.name}</h3>
                <p className="mt-2 max-w-[28ch] text-sm text-ash">{c.description}</p>
                <span className="mono-label mt-4 inline-block border-b border-venom/0 text-bone transition-all group-hover:border-venom group-hover:text-venom">
                  EXPLORE →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
