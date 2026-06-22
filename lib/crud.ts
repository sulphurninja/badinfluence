import { NextResponse } from "next/server";
import type { Model } from "mongoose";
import { dbConnect } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

/** Generates admin-guarded list/create + id-based get/update/delete handlers for a model. */
export function crudFor(getModel: () => Model<unknown>) {
  const list = async () => {
    try {
      await dbConnect();
      const items = await getModel().find().sort({ createdAt: -1 }).lean();
      return NextResponse.json({ items });
    } catch (e) {
      return NextResponse.json({ error: e instanceof Error ? e.message : "error" }, { status: 500 });
    }
  };

  const create = async (req: Request) => {
    if (!(await requireAdmin())) return NextResponse.json({ error: "unauthorized" }, { status: 403 });
    try {
      await dbConnect();
      const item = await getModel().create(await req.json());
      return NextResponse.json({ item }, { status: 201 });
    } catch (e) {
      return NextResponse.json({ error: e instanceof Error ? e.message : "error" }, { status: 400 });
    }
  };

  const update = async (req: Request, { params }: { params: Promise<{ id: string }> }) => {
    if (!(await requireAdmin())) return NextResponse.json({ error: "unauthorized" }, { status: 403 });
    try {
      await dbConnect();
      const { id } = await params;
      const item = await getModel().findByIdAndUpdate(id, await req.json(), { new: true, runValidators: true }).lean();
      return NextResponse.json({ item });
    } catch (e) {
      return NextResponse.json({ error: e instanceof Error ? e.message : "error" }, { status: 400 });
    }
  };

  const remove = async (_req: Request, { params }: { params: Promise<{ id: string }> }) => {
    if (!(await requireAdmin())) return NextResponse.json({ error: "unauthorized" }, { status: 403 });
    try {
      await dbConnect();
      const { id } = await params;
      await getModel().findByIdAndDelete(id);
      return NextResponse.json({ ok: true });
    } catch (e) {
      return NextResponse.json({ error: e instanceof Error ? e.message : "error" }, { status: 500 });
    }
  };

  return { list, create, update, remove };
}
