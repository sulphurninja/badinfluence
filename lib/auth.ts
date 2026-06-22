import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { dbConnect } from "@/lib/db";
import { User } from "@/models";

const SECRET = process.env.JWT_SECRET || "bi_dev_secret_change_me";
export const COOKIE = "bi_token";

export type TokenPayload = { id: string; email: string; isAdmin: boolean };

export function signToken(payload: TokenPayload): string {
  return jwt.sign(payload, SECRET, { expiresIn: "30d" });
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, SECRET) as TokenPayload;
  } catch {
    return null;
  }
}

export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 24 * 30,
};

/** Reads the JWT cookie and returns the DB user (or null). */
export async function getCurrentUser() {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (!token) return null;
  const payload = verifyToken(token);
  if (!payload) return null;
  try {
    await dbConnect();
    const user = await User.findById(payload.id).select("-passwordHash").lean();
    return user as { _id: unknown; name: string; email: string; isAdmin: boolean; memberNo: number; tier: string } | null;
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user || !user.isAdmin) return null;
  return user;
}
