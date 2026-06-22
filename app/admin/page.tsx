import Link from "next/link";
import { Shirt, Ticket, Megaphone, Tag, Users, ShoppingCart } from "lucide-react";
import { dbConnect } from "@/lib/db";
import { Product, Coupon, Banner, Offer, User, Order } from "@/models";

async function getStats() {
  try {
    await dbConnect();
    const [products, coupons, banners, offers, users, orders] = await Promise.all([
      Product.countDocuments(),
      Coupon.countDocuments(),
      Banner.countDocuments(),
      Offer.countDocuments(),
      User.countDocuments(),
      Order.countDocuments(),
    ]);
    return { products, coupons, banners, offers, users, orders, error: null as string | null };
  } catch (e) {
    return { products: 0, coupons: 0, banners: 0, offers: 0, users: 0, orders: 0, error: e instanceof Error ? e.message : "db error" };
  }
}

export default async function AdminDashboard() {
  const s = await getStats();
  const cards = [
    [Shirt, "PRODUCTS", s.products, "/admin/products"],
    [Ticket, "COUPONS", s.coupons, "/admin/coupons"],
    [Megaphone, "BANNERS", s.banners, "/admin/banners"],
    [Tag, "OFFERS", s.offers, "/admin/offers"],
    [Users, "MEMBERS", s.users, "/admin"],
    [ShoppingCart, "ORDERS", s.orders, "/admin"],
  ] as const;

  return (
    <div>
      <p className="mono-label text-venom">COMMAND CENTER</p>
      <h1 className="mt-2 font-display text-[var(--text-display-1)] text-bone">DASHBOARD</h1>

      {s.error && (
        <div className="mt-6 border border-siren/40 bg-[#2A0E0E] p-4">
          <p className="mono-label text-siren">DB NOT CONNECTED — {s.error.toUpperCase()}</p>
          <p className="mt-1 text-sm text-ash">add MONGODB_URI to .env.local, restart, then hit /api/seed?key=YOUR_SEED_KEY</p>
        </div>
      )}

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {cards.map(([Icon, label, count, href]) => (
          <Link key={label} href={href} className="group border border-smoke bg-ink p-6 transition-colors hover:border-venom">
            <Icon className="size-6 text-venom" strokeWidth={1.5} />
            <p className="mono-label mt-4 text-ash">{label}</p>
            <p className="font-display text-5xl text-bone">{String(count).padStart(2, "0")}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
