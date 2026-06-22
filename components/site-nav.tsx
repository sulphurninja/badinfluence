import Image from "next/image";
import Link from "next/link";
import { Search, User } from "lucide-react";
import { CartButton } from "@/components/cart-button";
import { MobileMenu } from "@/components/mobile-menu";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-smoke bg-black backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-[clamp(16px,5vw,96px)]">
        <Link href="/" className="relative block h-9 w-[136px] shrink-0 sm:h-10 md:h-12 ">
          <Image
            src="/brand/logo.png"
            alt="BAD INFLUENCE"
            fill
            priority
            sizes="172px"
            className="md:scale-250 scale-[250%] ml-20 md:ml-0 md:mt-1 mt-2 object-contain object-left mix-blend-screen"
          />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {[
            ["SHOP", "/collections"],
            ["DROPS", "/drops"],
            ["THE CULT", "/cult"],
            ["LORE", "/lore"],
          ].map(([label, href]) => (
            <Link key={label} href={href} className="mono-label text-ash transition-colors hover:text-bone">
              {label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <span className="hidden items-center gap-1.5 lg:flex">
            <span className="size-1.5 animate-pulse rounded-full bg-venom" />
            <span className="mono-label text-venom">DROP LIVE</span>
          </span>
          <Link href="/search" aria-label="Search" className="hidden text-bone hover:text-venom sm:block">
            <Search className="size-5" strokeWidth={1.5} />
          </Link>
          <Link href="/account" aria-label="Account" className="hidden text-bone hover:text-venom sm:block">
            <User className="size-5" strokeWidth={1.5} />
          </Link>
          <CartButton />
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
