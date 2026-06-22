import { Button } from "@/components/ui/button";

export function Newsletter() {
  return (
    <section className="border-y border-smoke bg-ink py-[clamp(64px,12vw,160px)]">
      <div className="mx-auto max-w-[1440px] px-[clamp(16px,5vw,96px)] text-center">
        <p className="mono-label text-venom">UNLOCK 10% OFF · EARLY ACCESS · NO SPAM, ONLY GOSPEL</p>
        <h2 className="mx-auto mt-4 max-w-[14ch] font-display text-[var(--text-display-1)] text-bone">
          GET IN BEFORE THE WORLD DOES
        </h2>
        <form className="mx-auto mt-8 flex max-w-md items-center gap-0 border border-smoke">
          <input
            type="email"
            required
            placeholder="YOUR@EMAIL.COM"
            className="mono-label h-14 w-full bg-transparent px-4 text-bone placeholder:text-ash focus:outline-none"
          />
          <Button type="submit" variant="drop" size="lg" className="h-14 shrink-0">
            JOIN
          </Button>
        </form>
        <p className="mono-label mt-4 text-ash">YOU&apos;LL BE MEMBER #0429 OF THE CULT.</p>
      </div>
    </section>
  );
}
