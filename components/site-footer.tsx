import Link from "next/link";

const cols = [
  { title: "SHOP", links: [["Collections", "/collections"], ["Drops", "/drops"], ["Sold Out Archive", "/sold-out"], ["Gift Cards", "/gift-cards"]] },
  { title: "THE CULT", links: [["Membership", "/cult"], ["Referrals", "/cult"], ["Early Access", "/cult"], ["The Lore", "/lore"]] },
  { title: "HELP", links: [["Shipping", "/shipping"], ["Returns", "/returns"], ["Size Guide", "/size-guide"], ["Contact", "/contact"]] },
  { title: "FOLLOW", links: [["Instagram", "#"], ["TikTok", "#"], ["Discord", "#"], ["X", "#"]] },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-smoke bg-void">
      <div className="mx-auto max-w-[1440px] px-[clamp(16px,5vw,96px)] py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="mono-label text-bone">{col.title}</h4>
              <ul className="mt-4 space-y-2">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="text-sm text-ash transition-colors hover:text-venom">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-smoke pt-8 md:flex-row md:items-center">
          <span className="font-display text-3xl text-bone">
            MADE ONCE<span className="text-venom">.</span> WORN FOREVER<span className="text-venom">.</span>
          </span>
          <span className="mono-label text-ash">© {new Date().getFullYear()} BAD INFLUENCE — ALL ARCS RESERVED</span>
        </div>
      </div>
    </footer>
  );
}
