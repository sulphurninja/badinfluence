import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ user: null }, { status: 401 });
    return NextResponse.json({
      user: {
        name: user.name,
        email: user.email,
        memberNo: user.memberNo,
        tier: user.tier,
        isAdmin: user.isAdmin,
      },
    });
  } catch {
    return NextResponse.json({ user: null }, { status: 401 });
  }
}
