import { PageShell, PageHero } from "@/components/page-shell";

const faqs = [
  ["WHAT'S THE RETURN WINDOW?", "7 days from delivery. no questions, no guilt trips. we're villains, not monsters."],
  ["HOW DO I START A RETURN?", "head to your member dashboard → orders → start return. or hit us at returns@badinfluence.xyz. we'll send a prepaid label."],
  ["WHEN DO I GET MY MONEY?", "refunds hit your original payment method within 5–7 business days of us receiving the piece."],
  ["CAN I EXCHANGE FOR A DIFFERENT SIZE?", "yes — subject to stock. since we make once, exchange fast or it's gone."],
  ["WHAT CAN'T BE RETURNED?", "worn, washed, or tag-removed pieces. final-sale drops are marked clearly at checkout."],
];

export default function ReturnsPage() {
  return (
    <PageShell>
      <PageHero eyebrow="NO STRESS" title="RETURNS" sub="changed your mind? it happens. here's how we make it painless." />
      <section className="mx-auto max-w-[820px] px-[clamp(16px,5vw,32px)] py-[clamp(40px,6vw,72px)]">
        <div className="divide-y divide-smoke border-y border-smoke">
          {faqs.map(([q, a]) => (
            <div key={q} className="py-6">
              <h3 className="font-display text-xl text-bone">{q}</h3>
              <p className="mt-2 text-ash">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
