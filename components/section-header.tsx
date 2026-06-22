import Link from "next/link";
import { cn } from "@/lib/utils";

/** Art-directed section header with an oversized index number for editorial rhythm. */
export function SectionHeader({
  index,
  eyebrow,
  title,
  href,
  hrefLabel = "VIEW ALL",
  align = "left",
  accent = "venom",
  meta,
  className,
}: {
  index?: string;
  eyebrow: string;
  title: string;
  href?: string;
  hrefLabel?: string;
  align?: "left" | "center";
  accent?: "venom" | "siren";
  meta?: string;
  className?: string;
}) {
  const accentText = accent === "siren" ? "text-siren" : "text-venom";
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center sm:text-center",
        className
      )}
    >
      <div className={cn("flex items-end gap-3 sm:gap-5", align === "center" && "justify-center")}>
        {index && (
          <span className="font-display text-[clamp(2.5rem,7vw,4.5rem)] leading-[0.8] text-smoke">{index}</span>
        )}
        <div>
          <p className={cn("mono-label", accentText)}>{eyebrow}</p>
          <h2 className="mt-1.5 font-display text-[var(--text-display-2)] text-bone">{title}</h2>
        </div>
      </div>
      {(href || meta) && (
        <div className="flex items-center gap-4">
          {meta && <span className="mono-label text-ash">{meta}</span>}
          {href && (
            <Link href={href} className="mono-label whitespace-nowrap text-ash transition-colors hover:text-venom">
              {hrefLabel} →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
