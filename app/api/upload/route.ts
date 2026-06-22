import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { uploadToS3, hasS3 } from "@/lib/s3";

export const runtime = "nodejs";

const MAX_BYTES = 8 * 1024 * 1024; // 8MB
const ALLOWED = ["image/png", "image/jpeg", "image/webp", "image/gif", "image/avif"];

export async function POST(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "unauthorized" }, { status: 403 });
  if (!hasS3) return NextResponse.json({ error: "S3 is not configured" }, { status: 500 });

  try {
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return NextResponse.json({ error: "no file" }, { status: 400 });
    if (!ALLOWED.includes(file.type)) return NextResponse.json({ error: "unsupported file type" }, { status: 400 });
    if (file.size > MAX_BYTES) return NextResponse.json({ error: "file too large (max 8MB)" }, { status: 400 });

    const buffer = Buffer.from(await file.arrayBuffer());
    const url = await uploadToS3(buffer, file.type);
    return NextResponse.json({ url });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "upload failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
