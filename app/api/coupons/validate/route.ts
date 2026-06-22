import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { Coupon } from "@/models";

export async function POST(req: Request) {
  try {
    const { code, subtotal } = await req.json();
    await dbConnect();
    const coupon = await Coupon.findOne({ code: String(code || "").toUpperCase(), active: true });

    if (!coupon) return NextResponse.json({ valid: false, error: "invalid code" }, { status: 404 });
    if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date())
      return NextResponse.json({ valid: false, error: "code expired" }, { status: 410 });
    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit)
      return NextResponse.json({ valid: false, error: "code maxed out" }, { status: 410 });
    if (subtotal < coupon.minSubtotal)
      return NextResponse.json({ valid: false, error: `min order ₹${coupon.minSubtotal}` }, { status: 400 });

    const discount =
      coupon.type === "percent"
        ? Math.round((subtotal * coupon.value) / 100)
        : Math.min(coupon.value, subtotal);

    return NextResponse.json({ valid: true, code: coupon.code, type: coupon.type, value: coupon.value, discount });
  } catch (e) {
    return NextResponse.json({ valid: false, error: e instanceof Error ? e.message : "error" }, { status: 500 });
  }
}
