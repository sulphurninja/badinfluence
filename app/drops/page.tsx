import Image from "next/image";
import Link from "next/link";
import { PageShell, PageHero } from "@/components/page-shell";
import { Countdown } from "@/components/countdown";
import { Button } from "@/components/ui/button";
import { COLLECTIONS, NEXT_DROP } from "@/lib/data";

const upcoming = [
  { name: NEXT_DROP.name, at: NEXT_DROP.at, image: "/collections/brainrot.png", desc: "the internet, distilled into 480 GSM." },
  { name: "MEMES VOL. 02", at: new Date(Date.now() + 1000 * 60 * 60 * 24 * 9).toISOString(), image: "/collections/memes.png", desc: "post-ironic. high fashion. cursed." },
  { name: "HIPHOP — NIGHT SHIFT", at: new Date(Date.now() + 1000 * 60 * 60 * 24 * 16).toISOString(), image: "/collections/hiphop.png", desc: "made for the after-hours." },
];

const past = [
  { name: "ANIME — LOST AGAIN.", image: "/collections/anime.png", sold: "SOLD OUT IN 4 MIN" },
  { name: "MKB AAG", image: "/products/mkb-aag.png", sold: "SOLD OUT IN 11 MIN" },
];

export default function DropsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="THE DROP CALENDAR"
        title="DROPS"
        sub="appointment shopping. drops go live, then they're gone forever. set your alarm or cope."
      />

      <section className="px-[clamp(16px,5vw,96px)] py-[clamp(40px,6vw,72px)]">
        <h2 className="mb-8 font-display text-[var(--text-display-2)] text-bone">UPCOMING</h2>
        <div className="space-y-4">
          {upcoming.map((d) => (
            <div key={d.name} className="relative flex flex-col gap-6 overflow-hidden border border-smoke bg-ink p-6 md:flex-row md:items-center md:justify-between">
              <div className="relative h-40 w-full shrink-0 overflow-hidden border border-smoke md:w-64">
                <Image src={d.image} alt={d.name} fill sizes="256px" className="object-cover" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-3xl text-bone">{d.name}</h3>
                <p className="mt-2 text-ash">{d.desc}</p>
                <Button variant="ghost-venom" className="mt-4">JOIN THE WAITLIST</Button>
              </div>
              <div className="md:text-right">
                <p className="mono-label mb-2 text-ash">GOES LIVE IN</p>
                <Countdown iso={d.at} />
              </div>
            </div>
          ))}
        </div>

        <h2 className="mb-8 mt-16 font-display text-[var(--text-display-2)] text-bone">THE ARCHIVE</h2>
        <p className="mb-8 max-w-[50ch] text-ash">you missed these. never again. join the cult to get in first.</p>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {past.map((d) => (
            <div key={d.name} className="relative aspect-[4/5] overflow-hidden border border-smoke">
              <Image src={d.image} alt={d.name} fill sizes="25vw" className="object-cover grayscale" />
              <div className="absolute inset-0 bg-void/50" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                <span className="mono-label bg-siren px-2 py-1 font-bold text-bone">{d.sold}</span>
                <h3 className="mt-3 font-display text-xl text-bone">{d.name}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 border border-venom/30 bg-ink p-8 text-center">
          <h3 className="font-display text-3xl text-bone">NEVER MISS A DROP AGAIN</h3>
          <p className="mx-auto mt-3 max-w-[44ch] text-ash">cult members get early access + a heads up before every drop goes public.</p>
          <Button asChild variant="drop" size="lg" className="mt-6"><Link href="/cult">JOIN THE CULT →</Link></Button>
        </div>
      </section>
    </PageShell>
  );
}
