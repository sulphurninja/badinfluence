import { Instagram, MessageCircle, Mail } from "lucide-react";
import { PageShell, PageHero } from "@/components/page-shell";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero eyebrow="SLIDE IN" title="CONTACT" sub="real humans. fast replies. no bots pretending to care." />
      <section className="mx-auto grid max-w-[1100px] gap-10 px-[clamp(16px,5vw,32px)] py-[clamp(40px,6vw,72px)] lg:grid-cols-2">
        <form className="space-y-4">
          {[
            ["NAME", "text", "what they call you"],
            ["EMAIL", "email", "your@email.com"],
          ].map(([label, type, ph]) => (
            <div key={label}>
              <label className="mono-label text-ash">{label}</label>
              <input type={type} placeholder={ph} className="mono-label mt-2 h-12 w-full border border-smoke bg-transparent px-4 text-bone placeholder:text-ash/60 focus:border-venom focus:outline-none" />
            </div>
          ))}
          <div>
            <label className="mono-label text-ash">MESSAGE</label>
            <textarea rows={5} placeholder="say something unhinged" className="mono-label mt-2 w-full border border-smoke bg-transparent p-4 text-bone placeholder:text-ash/60 focus:border-venom focus:outline-none" />
          </div>
          <Button type="submit" variant="drop" size="block">SEND IT</Button>
        </form>

        <div className="space-y-4">
          {[
            [Mail, "EMAIL", "hey@badinfluence.xyz", "replies within 24h"],
            [Instagram, "INSTAGRAM", "@badinfluence", "fastest replies in DMs"],
            [MessageCircle, "DISCORD", "the cult server", "join 12k+ members"],
          ].map(([Icon, label, val, note]) => {
            const I = Icon as typeof Mail;
            return (
              <div key={label as string} className="flex items-center gap-4 border border-smoke bg-ink p-5">
                <I className="size-6 text-venom" strokeWidth={1.5} />
                <div>
                  <p className="mono-label text-ash">{label as string}</p>
                  <p className="font-display text-lg text-bone">{val as string}</p>
                  <p className="text-sm text-ash">{note as string}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
