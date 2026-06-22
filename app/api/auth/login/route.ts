import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { dbConnect } from "@/lib/db";
import { User } from "@/models";
import { signToken, COOKIE, cookieOptions } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) return NextResponse.json({ error: "email and password required" }, { status: 400 });
    await dbConnect();

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return NextResponse.json({ error: "wrong email or password" }, { status: 401 });
    }

    const token = signToken({ id: String(user._id), email: user.email, isAdmin: user.isAdmin });
    const res = NextResponse.json({
      user: { name: user.name, email: user.email, memberNo: user.memberNo, tier: user.tier, isAdmin: user.isAdmin },
    });
    res.cookies.set(COOKIE, token, cookieOptions);
    return res;
  } catch (e) {
    const msg = e instanceof Error ? e.message : "server error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
