import Link from "next/link";
import { redirect } from "next/navigation";
import { LayoutDashboard, Shirt, Layers, Ticket, Megaphone, Tag, LogOut, ExternalLink } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";

const nav = [
  ["/admin", "DASHBOARD", LayoutDashboard],
  ["/admin/products", "PRODUCTS", Shirt],
  ["/admin/collections", "COLLECTIONS", Layers],
  ["/admin/coupons", "COUPONS", Ticket],
  ["/admin/banners", "BANNERS", Megaphone],
  ["/admin/offers", "OFFERS", Tag],
] as const;

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  let user = null;
  try {
    user = await getCurrentUser();
  } catch {
    // DB not configured yet — fall through to redirect
  }
  if (!user || !user.isAdmin) redirect("/login");

  return (
    <div className="flex min-h-screen bg-void">
      {/* Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-smoke bg-ink p-5 md:flex">
        <Link href="/admin" className="font-display text-xl text-bone">
          BAD<span className="text-venom">.</span>ADMIN
        </Link>
        <nav className="mt-8 flex flex-1 flex-col gap-1">
          {nav.map(([href, label, Icon]) => (
            <Link key={href} href={href} className="mono-label flex items-center gap-3 px-3 py-3 text-ash transition-colors hover:bg-smoke hover:text-bone">
              <Icon className="size-4" /> {label}
            </Link>
          ))}
        </nav>
        <div className="space-y-1 border-t border-smoke pt-4">
          <Link href="/" className="mono-label flex items-center gap-3 px-3 py-2 text-ash hover:text-venom"><ExternalLink className="size-4" /> VIEW STORE</Link>
          <form action="/api/auth/logout" method="post">
            <Link href="/" className="mono-label flex items-center gap-3 px-3 py-2 text-ash hover:text-siren"><LogOut className="size-4" /> {user.name}</Link>
          </form>
        </div>
      </aside>

      {/* Mobile top nav */}
      <div className="flex w-full flex-col">
        <header className="flex items-center gap-4 overflow-x-auto border-b border-smoke bg-ink px-4 py-3 md:hidden">
          {nav.map(([href, label]) => (
            <Link key={href} href={href} className="mono-label shrink-0 text-ash hover:text-bone">{label}</Link>
          ))}
        </header>
        <main className="flex-1 p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
