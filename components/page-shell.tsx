import type { ReactNode } from "react";
import { AnnouncementBar } from "@/components/announcement-bar";
import { SiteNav } from "@/components/site-nav";
import { FlashStrip } from "@/components/flash-strip";
import { SiteFooter } from "@/components/site-footer";

export function PageShell({ children, flash = true }: { children: ReactNode; flash?: boolean }) {
  return (
    <>
      <AnnouncementBar />
      <SiteNav />
      {flash && <FlashStrip />}
      <main className="min-h-[60vh] pb-24">{children}</main>
      <SiteFooter />
    </>
  );
}

export function PageHero({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <section className="border-b border-smoke px-[clamp(16px,5vw,96px)] py-[clamp(40px,7vw,88px)]">
      <p className="mono-label text-venom">{eyebrow}</p>
      <h1 className="mt-2 font-display text-[var(--text-display-1)] text-bone">{title}</h1>
      {sub && <p className="mt-4 max-w-[60ch] text-lg text-ash">{sub}</p>}
    </section>
  );
}
