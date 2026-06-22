"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "signup failed");
      router.push("/account");
      router.refresh();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "something broke");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageShell flash={false}>
      <section className="mx-auto max-w-[440px] px-[clamp(16px,5vw,32px)] py-[clamp(48px,8vw,112px)]">
        <p className="mono-label text-venom">GET 10% OFF + EARLY ACCESS</p>
        <h1 className="mt-2 font-display text-[var(--text-display-2)] text-bone">JOIN THE CULT</h1>

        <form onSubmit={submit} className="mt-8 space-y-4">
          <input required placeholder="NAME" value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mono-label h-12 w-full border border-smoke bg-transparent px-4 text-bone placeholder:text-ash/60 focus:border-venom focus:outline-none" />
          <input type="email" required placeholder="EMAIL" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mono-label h-12 w-full border border-smoke bg-transparent px-4 text-bone placeholder:text-ash/60 focus:border-venom focus:outline-none" />
          <input type="password" required minLength={6} placeholder="PASSWORD (MIN 6)" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="mono-label h-12 w-full border border-smoke bg-transparent px-4 text-bone placeholder:text-ash/60 focus:border-venom focus:outline-none" />
          {err && <p className="mono-label text-siren">{err.toUpperCase()}</p>}
          <Button type="submit" variant="drop" size="block" disabled={loading}>
            {loading ? "CREATING…" : "CLAIM MY MEMBER #"}
          </Button>
        </form>

        <p className="mono-label mt-6 text-ash">
          ALREADY IN? <Link href="/login" className="text-venom hover:underline">LOG IN →</Link>
        </p>
      </section>
    </PageShell>
  );
}
