"use client";

import { useEffect } from "react";

// "BAD INFLUENCE" stays constant — only the emoji updates.
const BASE = "BAD INFLUENCE — made once. worn forever.";
const EMOJIS = ["🔥", "💀", "👁️", "⚡", "🧪", "🩸", "🖤", "☠️", "✨", "👀", "🕷️", "💣"];

export function AnimatedTitle() {
  useEffect(() => {
    let i = 0;
    const tick = () => {
      document.title = `${EMOJIS[i % EMOJIS.length]} ${BASE}`;
      i++;
    };
    tick();
    const id = setInterval(tick, 650);
    return () => {
      clearInterval(id);
      document.title = BASE;
    };
  }, []);

  return null;
}
