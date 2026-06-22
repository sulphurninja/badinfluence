"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { UploadCloud, X, Loader2 } from "lucide-react";

async function uploadFile(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body: fd });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "upload failed");
  return data.url as string;
}

/** Single image uploader with preview. */
export function ImageUpload({ value, onChange }: { value?: string; onChange: (url: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const handle = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    setErr("");
    try {
      onChange(await uploadFile(file));
    } catch (e) {
      setErr(e instanceof Error ? e.message : "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-2">
      <div className="flex items-center gap-3">
        <div className="relative size-24 shrink-0 overflow-hidden border border-smoke bg-void">
          {value ? (
            <img src={value} alt="preview" className="size-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center text-ash"><UploadCloud className="size-6" /></div>
          )}
          {busy && <div className="absolute inset-0 flex items-center justify-center bg-void/70"><Loader2 className="size-5 animate-spin text-venom" /></div>}
        </div>
        <div className="flex-1">
          <button type="button" onClick={() => inputRef.current?.click()} disabled={busy}
            className="mono-label border border-smoke px-3 py-2 text-bone hover:border-venom hover:text-venom disabled:opacity-50">
            {busy ? "UPLOADING…" : value ? "REPLACE" : "UPLOAD IMAGE"}
          </button>
          {value && (
            <button type="button" onClick={() => onChange("")} className="mono-label ml-2 text-ash hover:text-siren">REMOVE</button>
          )}
          <p className="mono-label mt-2 truncate text-ash">{value ? value.split("/").pop() : "PNG · JPG · WEBP · MAX 8MB"}</p>
        </div>
      </div>
      <input ref={inputRef} type="file" accept="image/*" hidden onChange={(e) => handle(e.target.files?.[0])} />
      {err && <p className="mono-label mt-2 text-siren">{err.toUpperCase()}</p>}
    </div>
  );
}

/** Multi-image gallery uploader with previews + remove. */
export function MultiImageUpload({ value = [], onChange }: { value?: string[]; onChange: (urls: string[]) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const handle = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    setErr("");
    try {
      const urls = await Promise.all(Array.from(files).map(uploadFile));
      onChange([...value, ...urls]);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-2">
      <div className="flex flex-wrap gap-2">
        {value.map((url, i) => (
          <div key={url} className="relative size-20 overflow-hidden border border-smoke">
            <img src={url} alt={`gallery ${i}`} className="size-full object-cover" />
            <button type="button" onClick={() => onChange(value.filter((u) => u !== url))}
              className="absolute right-0 top-0 bg-void/80 p-0.5 text-bone hover:text-siren" aria-label="Remove">
              <X className="size-3.5" />
            </button>
          </div>
        ))}
        <button type="button" onClick={() => inputRef.current?.click()} disabled={busy}
          className="flex size-20 items-center justify-center border border-dashed border-smoke text-ash hover:border-venom hover:text-venom disabled:opacity-50">
          {busy ? <Loader2 className="size-5 animate-spin" /> : <UploadCloud className="size-5" />}
        </button>
      </div>
      <input ref={inputRef} type="file" accept="image/*" multiple hidden onChange={(e) => handle(e.target.files)} />
      {err && <p className="mono-label mt-2 text-siren">{err.toUpperCase()}</p>}
    </div>
  );
}
