import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { dbConnect } from "@/lib/db";
import { User } from "@/models";
import { signToken, COOKIE, cookieOptions } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();
    if (!name || !email || !password || password.length < 6) {
      return NextResponse.json({ error: "name, email and a 6+ char password are required" }, { status: 400 });
    }
    await dbConnect();

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return NextResponse.json({ error: "that email is already in the cult" }, { status: 409 });

    const passwordHash = await bcrypt.hash(password, 10);
    const memberNo = 428 + (await User.countDocuments());
    const user = await User.create({ name, email, passwordHash, memberNo, tier: "INITIATE" });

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
