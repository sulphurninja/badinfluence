import type { Metadata } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartDrawer } from "@/components/cart-drawer";
import { PurchaseTicker } from "@/components/purchase-ticker";
import { AnimatedTitle } from "@/components/animated-title";

/**
 * Type system — 3 voices (see docs/DESIGN_SYSTEM.md §1.2).
 * Free Google-fonts tier. `Archivo` is variable; we push it to expanded width
 * via `font-stretch` in globals.css (.font-display). Swap to PP Neue Montreal /
 * Druk Wide (self-hosted via next/font/local) for the premium tier — keep the
 * same CSS var names.
 */
const display = Archivo({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-display",
  display: "swap",
});

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BAD INFLUENCE — made once. worn forever.",
  description: "Premium streetwear for the main character. Limited drops. No restocks.",
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // dark = the brand's native surface. `grain` adds the film-grain overlay.
    <html lang="en" className={`dark ${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="grain min-h-screen">
        {children}
        <AnimatedTitle />
        <CartDrawer />
        <PurchaseTicker />
      </body>
    </html>
  );
}
