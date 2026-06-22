import { FLASH_OFFER } from "@/lib/data";

export function AnnouncementBar() {
  const msg = `${FLASH_OFFER.copy} — CODE ${FLASH_OFFER.code} · FREE SHIPPING OVER ₹${FLASH_OFFER.freeShipOver} · 10% OFF YOUR FIRST ORDER · MADE ONCE. NEVER RESTOCKED ·`;
  return (
    <div className="w-full overflow-hidden border-b border-smoke bg-void">
      <div className="flex whitespace-nowrap py-2 [animation:marquee_28s_linear_infinite]">
        {[0, 1].map((i) => (
          <span key={i} className="mono-label flex shrink-0 items-center text-ash">
            {Array.from({ length: 4 }).map((_, j) => (
              <span key={j} className="mx-4 flex items-center gap-4">
                <span className="size-1.5 bg-venom" />
                {msg}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
