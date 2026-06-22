"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ImageUpload, MultiImageUpload } from "@/components/admin/image-upload";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "number" | "textarea" | "checkbox" | "select" | "image" | "images";
  options?: string[];
  placeholder?: string;
};

type Item = Record<string, unknown> & { _id?: string };

export function ResourceManager({
  title,
  endpoint,
  dataKey,
  fields,
  columns,
  titleField,
}: {
  title: string;
  endpoint: string;
  dataKey: string;
  fields: Field[];
  columns: string[];
  titleField: string;
}) {
  const [items, setItems] = useState<Item[]>([]);
  const [editing, setEditing] = useState<Item | null>(null);
  const [form, setForm] = useState<Item>({});
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch(endpoint);
    const data = await res.json();
    setItems(data[dataKey] ?? []);
    setLoading(false);
  }, [endpoint, dataKey]);

  useEffect(() => { load(); }, [load]);

  const openNew = () => { setEditing({}); setForm({}); setErr(""); };
  const openEdit = (item: Item) => { setEditing(item); setForm({ ...item }); setErr(""); };
  const close = () => setEditing(null);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErr("");
    try {
      const isEdit = Boolean(editing?._id);
      const url = isEdit ? `${endpoint}/${editing!._id}` : endpoint;
      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "save failed");
      close();
      await load();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "error");
    } finally {
      setSaving(false);
    }
  };

  const del = async (id?: string) => {
    if (!id || !confirm("delete this for good?")) return;
    await fetch(`${endpoint}/${id}`, { method: "DELETE" });
    await load();
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-[var(--text-display-2)] text-bone">{title}</h1>
        <Button onClick={openNew} variant="drop" size="sm"><Plus className="size-4" /> NEW</Button>
      </div>

      {loading ? (
        <div className="h-48 w-full shimmer" />
      ) : items.length === 0 ? (
        <p className="mono-label text-ash">NOTHING HERE YET. HIT NEW.</p>
      ) : (
        <div className="overflow-x-auto border border-smoke">
          <table className="w-full">
            <thead>
              <tr className="border-b border-smoke bg-ink">
                {columns.map((c) => <th key={c} className="mono-label px-4 py-3 text-left text-ash">{c}</th>)}
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={String(item._id)} className="border-b border-smoke last:border-0">
                  {columns.map((c) => (
                    <td key={c} className="px-4 py-3 text-sm text-bone/90">
                      {c === "image" ? (
                        item[c] ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={String(item[c])} alt="" className="size-12 border border-smoke object-cover" />
                        ) : (
                          <span className="flex size-12 items-center justify-center border border-dashed border-smoke text-ash">—</span>
                        )
                      ) : typeof item[c] === "boolean" ? (
                        item[c] ? "✓" : "—"
                      ) : (
                        String(item[c] ?? "—")
                      )}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(item)} className="text-ash hover:text-venom" aria-label="Edit"><Pencil className="size-4" /></button>
                      <button onClick={() => del(item._id)} className="text-ash hover:text-siren" aria-label="Delete"><Trash2 className="size-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Editor drawer */}
      {editing && (
        <>
          <div onClick={close} className="fixed inset-0 z-50 bg-void/70 backdrop-blur-sm" />
          <aside className="fixed right-0 top-0 z-50 flex h-full w-full max-w-lg flex-col border-l border-smoke bg-ink">
            <header className="flex items-center justify-between border-b border-smoke p-5">
              <h2 className="font-display text-2xl text-bone">{editing._id ? "EDIT" : "NEW"} · {String(editing[titleField] ?? title)}</h2>
              <button onClick={close} className="text-ash hover:text-bone"><X className="size-5" /></button>
            </header>
            <form onSubmit={save} className="flex-1 space-y-4 overflow-y-auto p-5">
              {fields.map((f) => (
                <div key={f.name}>
                  <label className="mono-label text-ash">{f.label}</label>
                  {f.type === "image" ? (
                    <ImageUpload value={form[f.name] as string} onChange={(url) => setForm({ ...form, [f.name]: url })} />
                  ) : f.type === "images" ? (
                    <MultiImageUpload value={(form[f.name] as string[]) ?? []} onChange={(urls) => setForm({ ...form, [f.name]: urls })} />
                  ) : f.type === "checkbox" ? (
                    <label className="mt-2 flex cursor-pointer items-center gap-2">
                      <input type="checkbox" checked={Boolean(form[f.name])} onChange={(e) => setForm({ ...form, [f.name]: e.target.checked })} className="size-5 accent-[var(--venom)]" />
                      <span className="text-bone">{Boolean(form[f.name]) ? "ON" : "OFF"}</span>
                    </label>
                  ) : f.type === "textarea" ? (
                    <textarea rows={3} value={String(form[f.name] ?? "")} placeholder={f.placeholder}
                      onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                      className="mono-label mt-2 w-full border border-smoke bg-transparent p-3 text-bone focus:border-venom focus:outline-none" />
                  ) : f.type === "select" ? (
                    <select value={String(form[f.name] ?? "")} onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                      className="mono-label mt-2 h-12 w-full border border-smoke bg-ink px-3 text-bone focus:border-venom focus:outline-none">
                      <option value="">—</option>
                      {f.options?.map((o) => <option key={o} value={o}>{o || "(none)"}</option>)}
                    </select>
                  ) : (
                    <input type={f.type === "number" ? "number" : "text"} value={String(form[f.name] ?? "")} placeholder={f.placeholder}
                      onChange={(e) => setForm({ ...form, [f.name]: f.type === "number" ? Number(e.target.value) : e.target.value })}
                      className="mono-label mt-2 h-12 w-full border border-smoke bg-transparent px-3 text-bone focus:border-venom focus:outline-none" />
                  )}
                </div>
              ))}
              {err && <p className="mono-label text-siren">{err.toUpperCase()}</p>}
            </form>
            <footer className="border-t border-smoke p-5">
              <Button onClick={save} variant="drop" size="block" disabled={saving}>{saving ? "SAVING…" : "SAVE"}</Button>
            </footer>
          </aside>
        </>
      )}
    </div>
  );
}
