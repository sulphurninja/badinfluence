import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { dbConnect } from "@/lib/db";
import { Product, CollectionModel, Coupon, Banner, Offer, User } from "@/models";
import { PRODUCTS, COLLECTIONS, FLASH_OFFER } from "@/lib/data";

/** POST or GET /api/seed?key=SEED_KEY — populates the DB and creates the admin user. */
export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get("key");
  if (key !== process.env.SEED_KEY) {
    return NextResponse.json({ error: "bad seed key" }, { status: 403 });
  }

  try {
    await dbConnect();

    // Products + collections
    for (const p of PRODUCTS) {
      await Product.updateOne({ slug: p.slug }, { $set: { ...p, badge: p.badge ?? "" } }, { upsert: true });
    }
    for (const [i, c] of COLLECTIONS.entries()) {
      await CollectionModel.updateOne({ slug: c.slug }, { $set: { ...c, order: i } }, { upsert: true });
    }

    // Coupons
    await Coupon.updateOne(
      { code: FLASH_OFFER.code },
      { $set: { code: FLASH_OFFER.code, type: "percent", value: 20, active: true, minSubtotal: 0 } },
      { upsert: true }
    );
    await Coupon.updateOne(
      { code: "FIRST10" },
      { $set: { code: "FIRST10", type: "percent", value: 10, active: true, minSubtotal: 0 } },
      { upsert: true }
    );

    // Banner + offer
    await Banner.updateOne(
      { title: "Drop Week" },
      { $set: { title: "Drop Week", text: FLASH_OFFER.copy, placement: "announcement", active: true } },
      { upsert: true }
    );
    await Offer.updateOne(
      { title: "Drop Week 20" },
      { $set: { title: "Drop Week 20", description: FLASH_OFFER.copy, code: FLASH_OFFER.code, endsAt: FLASH_OFFER.endsAt, freeShipOver: FLASH_OFFER.freeShipOver, active: true } },
      { upsert: true }
    );

    // Admin user
    const email = (process.env.ADMIN_EMAIL || "admin@badinfluence.xyz").toLowerCase();
    const existing = await User.findOne({ email });
    if (!existing) {
      const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD || "villain123", 10);
      await User.create({ name: "ADMIN", email, passwordHash, isAdmin: true, memberNo: 1, tier: "OG / CULT" });
    } else if (!existing.isAdmin) {
      existing.isAdmin = true;
      await existing.save();
    }

    const counts = {
      products: await Product.countDocuments(),
      collections: await CollectionModel.countDocuments(),
      coupons: await Coupon.countDocuments(),
      admin: email,
    };
    return NextResponse.json({ ok: true, seeded: counts });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "seed failed" }, { status: 500 });
  }
}
