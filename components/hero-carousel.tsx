"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Flame, ArrowRight, Star, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

type Slide = {
  label: string;
  title: string;
  sub: string;
  image: string;
  href: string;
  pos: string;
};

const SLIDES: Slide[] = [
  { label: "ANIME COLLECTION — LIVE", title: "LOST AGAIN.", sub: "premium streetwear for the main character. never restocked.", image: "/products/zoro.png", href: "/products/lost-again-oversized-tee", pos: "object-center" },
  { label: "MEMES — BESTSELLER", title: "MKB AAG.", sub: "set the timeline on fire. literally.", image: "/products/mkb-aag.png", href: "/products/mkb-aag-tee", pos: "object-center" },
  { label: "BRAINROT — VOL. 01", title: "CHRONICALLY ONLINE.", sub: "your screen time report is a war crime. wear it like a medal.", image: "/products/tyre.png", href: "/collections/brainrot", pos: "object-center" },
  { label: "HIPHOP — NEW DROP", title: "TALK IS CHEAP.", sub: "bars, gains, and generational trauma turned into drip.", image: "/collections/hiphop.png", href: "/collections/hiphop", pos: "object-center" },
];

const DURATION = 5500;

export function HeroCarousel() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = useCallback(() => setIdx((i) => (i + 1) % SLIDES.length), []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, DURATION);
    return () => clearInterval(id);
  }, [next, paused]);

  const slide = SLIDES[idx];

  return (
    <section
      className="relative overflow-hidden border-b border-smoke sm:flex sm:min-h-[88vh] sm:flex-col sm:justify-end"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Image area: right-sized in-flow band on mobile (fills width, no whitespace), full-bleed on desktop */}
      <div className="relative aspect-[5/4] w-full overflow-hidden bg-void sm:absolute sm:inset-0 sm:aspect-auto">
        <AnimatePresence>
          <motion.div
            key={idx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <motion.div
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: DURATION / 1000 + 1, ease: "linear" }}
              className="absolute inset-0"
            >
              <Image src={slide.image} alt={slide.title} fill priority sizes="100vw" className={`object-cover ${slide.pos}`} />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-r from-void/85 via-void/30 to-transparent sm:from-void sm:via-void/70" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-void to-transparent" />
      </div>

      {/* Animated text — below the image on mobile, overlay at bottom on desktop */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] bg-void px-[clamp(16px,5vw,96px)] pb-12 pt-7 sm:bg-transparent sm:pb-14 sm:pt-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="mono-label inline-flex items-center gap-2 bg-venom px-2 py-1 font-bold text-void">
              <Flame className="size-3.5 fill-void" /> {slide.label}
            </span>
            <h1 className="mt-4 font-display text-[var(--text-display-mega)] text-bone">
              {slide.title}
            </h1>
            <p className="mt-3 max-w-[36ch] text-base text-ash sm:text-lg">{slide.sub}</p>
          </motion.div>
        </AnimatePresence>

        {/* Credibility line */}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="flex items-center gap-1.5">
            <span className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-3.5 fill-venom text-venom" />)}
            </span>
            <span className="mono-label text-bone">4.9 · 2,147 REVIEWS</span>
          </span>
          <span className="mono-label hidden text-ash sm:inline">48,000+ SHIPPED</span>
          <span className="mono-label flex items-center gap-1.5 text-venom">
            <Eye className="size-3.5" /> 312 WATCHING THIS DROP
          </span>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Button asChild variant="drop" size="lg">
            <Link href={slide.href}>SHOP NOW <ArrowRight className="size-4" /></Link>
          </Button>
          <Button asChild variant="cult" size="lg">
            <Link href="#collections">VIEW COLLECTIONS</Link>
          </Button>
        </div>

        {/* Indicators */}
        <div className="mt-8 flex items-center gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.title}
              onClick={() => setIdx(i)}
              aria-label={`Go to ${s.title}`}
              className="group relative h-1 w-12 overflow-hidden bg-smoke"
            >
              <span
                className={`absolute inset-0 origin-left bg-venom ${i === idx && !paused ? "animate-[hero-bar_5.5s_linear]" : i < idx ? "scale-x-100" : "scale-x-0"}`}
                style={i === idx ? undefined : {}}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
