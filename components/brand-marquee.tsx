"use client";

type Props = {
  text?: string;
  className?: string;
  reverse?: boolean;
  variant?: "venom" | "outline" | "solid";
};

export function BrandMarquee({
  text = "BAD INFLUENCE",
  className = "",
  reverse = false,
  variant = "outline",
}: Props) {
  const items = Array.from({ length: 8 });
  const styles =
    variant === "venom"
      ? "bg-venom text-void"
      : variant === "solid"
        ? "bg-bone text-void"
        : "bg-void text-bone";

  return (
    <div className={`w-full overflow-hidden border-y border-smoke py-4 ${styles} ${className}`}>
      <div
        className="flex w-max whitespace-nowrap"
        style={{ animation: `marquee 26s linear infinite ${reverse ? "reverse" : ""}` }}
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {items.map((_, i) => (
              <span key={i} className="flex items-center">
                <span className="font-display px-6 text-4xl sm:text-6xl">{text}</span>
                <span className="text-2xl opacity-60">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
