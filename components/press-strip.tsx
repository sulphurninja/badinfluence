const PRESS = ["HYPEBEAST", "COMPLEX", "GQ INDIA", "VOGUE", "HIGHSNOBIETY", "DAZED", "i-D", "PAPER"];

/** "As seen on" credibility marquee — press logos as wordmarks. */
export function PressStrip() {
  return (
    <section className="border-y border-smoke bg-void py-6">
      <p className="mono-label mb-4 text-center text-ash">AS SEEN ON</p>
      <div className="w-full overflow-hidden">
        <div className="flex w-max whitespace-nowrap [animation:marquee_34s_linear_infinite]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {PRESS.map((name) => (
                <span
                  key={name}
                  className="font-display px-8 text-2xl text-ash/40 transition-colors hover:text-bone sm:text-3xl"
                >
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
