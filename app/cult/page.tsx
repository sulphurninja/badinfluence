import Link from "next/link";
import { Check, Crown, Zap, Gift, Users, Star } from "lucide-react";
import { PageShell, PageHero } from "@/components/page-shell";
import { BrandMarquee } from "@/components/brand-marquee";
import { Button } from "@/components/ui/button";

const tiers = [
  { name: "OUTSIDER", icon: Users, req: "FREE — JUST SIGN UP", perks: ["newsletter + drop alerts", "access to public drops", "member number"] },
  { name: "INITIATE", icon: Zap, req: "FIRST PURCHASE", perks: ["1 hour early access", "10% off first order", "birthday drip"], featured: false },
  { name: "INSIDER", icon: Star, req: "3 DROPS / 1 REFERRAL", perks: ["6 hour early access", "member-only colorways", "free shipping always"], featured: true },
  { name: "OG / CULT", icon: Crown, req: "TOP REFERRER / OG", perks: ["first access to everything", "exclusive pieces", "your name in the lore", "IRL invites"] },
];

export default function CultPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="YOU'RE NOT A CUSTOMER. YOU'RE IN THE STORY."
        title="THE CULT"
        sub="status you earn, not buy. the further you go, the earlier you get in. 12,408 members and counting."
      />

      {/* Tiers */}
      <section className="px-[clamp(16px,5vw,96px)] py-[clamp(40px,6vw,72px)]">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {tiers.map((t) => {
            const I = t.icon;
            return (
              <div key={t.name} className={`flex flex-col border p-6 ${t.featured ? "border-venom bg-ink" : "border-smoke bg-ink"}`}>
                {t.featured && <span className="mono-label mb-4 self-start bg-venom px-2 py-1 font-bold text-void">MOST WANTED</span>}
                <I className={`size-7 ${t.featured ? "text-venom" : "text-bone"}`} strokeWidth={1.5} />
                <h3 className="mt-4 font-display text-2xl text-bone">{t.name}</h3>
                <p className="mono-label mt-1 text-ash">{t.req}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {t.perks.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-bone/80">
                      <Check className="mt-0.5 size-4 shrink-0 text-venom" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <BrandMarquee text="EARN YOUR AURA" variant="venom" />

      {/* Referral */}
      <section className="grid gap-8 px-[clamp(16px,5vw,96px)] py-[clamp(40px,6vw,72px)] lg:grid-cols-2">
        <div className="border border-smoke bg-ink p-8">
          <Gift className="size-7 text-venom" strokeWidth={1.5} />
          <h2 className="mt-4 font-display text-3xl text-bone">BRING YOUR INFLUENCE</h2>
          <p className="mt-3 text-ash">refer the gang. you both climb tiers + unlock early access. status &gt; discounts.</p>
          <div className="mt-6 flex items-center gap-0 border border-smoke">
            <input readOnly value="BADINF.XYZ/R/YOU428" className="mono-label h-12 w-full bg-transparent px-4 text-bone" />
            <Button variant="drop" className="h-12 shrink-0">COPY</Button>
          </div>
          <p className="mono-label mt-3 text-ash">YOU&apos;VE REFERRED 0 — START THE CASCADE.</p>
        </div>
        <div className="border border-smoke bg-ink p-8">
          <Crown className="size-7 text-venom" strokeWidth={1.5} />
          <h2 className="mt-4 font-display text-3xl text-bone">LEADERBOARD</h2>
          <ul className="mt-6 space-y-3">
            {[["@delulu_king", 142], ["@ronin.exe", 119], ["@touch.grass", 88], ["@npc_no_more", 64]].map(([h, n], i) => (
              <li key={h as string} className="flex items-center justify-between border-b border-smoke pb-3">
                <span className="flex items-center gap-3">
                  <span className="mono-label text-venom">0{i + 1}</span>
                  <span className="text-bone">{h}</span>
                </span>
                <span className="mono-label text-ash">{n as number} REFERRALS</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-[clamp(16px,5vw,96px)] pb-[clamp(40px,6vw,72px)]">
        <div className="border border-venom/30 bg-ink p-8 text-center md:p-12">
          <h2 className="font-display text-[var(--text-display-2)] text-bone">JOIN THE CULT — GET 10% OFF</h2>
          <Button asChild variant="drop" size="lg" className="mt-6"><Link href="/signup">CLAIM YOUR MEMBER # →</Link></Button>
        </div>
      </section>
    </PageShell>
  );
}
