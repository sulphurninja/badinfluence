import { PageShell, PageHero } from "@/components/page-shell";

const rows = [
  ["XS", "36", "26", "27"],
  ["S", "38", "27", "28"],
  ["M", "42", "28", "29"],
  ["L", "46", "29", "30"],
  ["XL", "50", "30", "31"],
  ["XXL", "54", "31", "31.5"],
];

export default function SizeGuidePage() {
  return (
    <PageShell>
      <PageHero eyebrow="GET THE FIT RIGHT" title="SIZE GUIDE" sub="our pieces run oversized by design. want a regular fit? size down one." />
      <section className="mx-auto max-w-[820px] px-[clamp(16px,5vw,32px)] py-[clamp(40px,6vw,72px)]">
        <div className="overflow-x-auto border border-smoke">
          <table className="w-full">
            <thead>
              <tr className="border-b border-smoke bg-ink">
                {["SIZE", "CHEST (IN)", "LENGTH (IN)", "SHOULDER (IN)"].map((h) => (
                  <th key={h} className="mono-label px-4 py-4 text-left text-ash">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]} className="border-b border-smoke last:border-0">
                  <td className="px-4 py-4 font-display text-lg text-bone">{r[0]}</td>
                  {r.slice(1).map((c, i) => (
                    <td key={i} className="px-4 py-4 font-mono text-bone/80">{c}"</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 space-y-3 text-ash">
          <p><span className="text-bone">HOW TO MEASURE —</span> lay a tee you already love flat. measure pit-to-pit (chest) and collar-to-hem (length). match it to the table.</p>
          <p><span className="text-bone">STILL UNSURE?</span> DM @badinfluence with your height + weight. we'll call it for you.</p>
        </div>
      </section>
    </PageShell>
  );
}
