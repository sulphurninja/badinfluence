"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Crown, Package, Heart, LogOut } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";

type Me = { name: string; email: string; memberNo: number; tier: string; isAdmin?: boolean };

export default function AccountPage() {
  const router = useRouter();
  const [me, setMe] = useState<Me | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setMe(d?.user ?? null))
      .finally(() => setLoading(false));
  }, []);

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  };

  if (loading) {
    return <PageShell flash={false}><div className="px-[clamp(16px,5vw,96px)] py-24"><div className="h-40 w-full shimmer" /></div></PageShell>;
  }

  if (!me) {
    return (
      <PageShell flash={false}>
        <section className="px-[clamp(16px,5vw,96px)] py-[clamp(48px,8vw,112px)] text-center">
          <h1 className="font-display text-[var(--text-display-2)] text-bone">NOT LOGGED IN</h1>
          <p className="mt-3 text-ash">your legend hasn&apos;t started. fix that.</p>
          <div className="mt-6 flex justify-center gap-3">
            <Button asChild variant="drop"><Link href="/login">LOG IN</Link></Button>
            <Button asChild variant="cult"><Link href="/signup">JOIN THE CULT</Link></Button>
          </div>
        </section>
      </PageShell>
    );
  }

  return (
    <PageShell flash={false}>
      <section className="border-b border-smoke px-[clamp(16px,5vw,96px)] py-[clamp(32px,5vw,64px)]">
        <p className="mono-label text-venom">MEMBER #{String(me.memberNo).padStart(4, "0")}</p>
        <h1 className="mt-2 font-display text-[var(--text-display-1)] text-bone">{me.name.toUpperCase()}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="mono-label flex items-center gap-1.5 bg-venom px-2 py-1 font-bold text-void"><Crown className="size-3.5" /> {me.tier}</span>
          <span className="mono-label text-ash">{me.email}</span>
          {me.isAdmin && <Link href="/admin" className="mono-label text-venom hover:underline">→ ADMIN PANEL</Link>}
        </div>
      </section>

      <section className="grid gap-4 px-[clamp(16px,5vw,96px)] py-[clamp(40px,6vw,72px)] md:grid-cols-3">
        {[
          [Package, "ORDERS", "track every drop you've copped", "/account/orders"],
          [Heart, "WISHLIST", "the ones that got away", "/search"],
          [Crown, "MEMBERSHIP", "climb the tiers", "/cult"],
        ].map(([Icon, t, d, href]) => {
          const I = Icon as typeof Package;
          return (
            <Link key={t as string} href={href as string} className="group border border-smoke bg-ink p-6 transition-colors hover:border-venom">
              <I className="size-7 text-venom" strokeWidth={1.5} />
              <h3 className="mt-4 font-display text-2xl text-bone">{t as string}</h3>
              <p className="mt-1 text-sm text-ash">{d as string}</p>
            </Link>
          );
        })}
      </section>

      <section className="px-[clamp(16px,5vw,96px)]">
        <Button onClick={logout} variant="ghost-venom"><LogOut className="size-4" /> LOG OUT</Button>
      </section>
    </PageShell>
  );
}
