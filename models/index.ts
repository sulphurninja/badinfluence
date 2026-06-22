import mongoose, { Schema, model, models, type InferSchemaType } from "mongoose";

/* ─────────── USER ─────────── */
const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    isAdmin: { type: Boolean, default: false },
    memberNo: { type: Number, required: true },
    tier: { type: String, default: "OUTSIDER" },
  },
  { timestamps: true }
);

/* ─────────── PRODUCT ─────────── */
const productSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    collection: { type: String, required: true },
    price: { type: Number, required: true },
    compareAt: { type: Number },
    sold: { type: Number, default: 0 },
    total: { type: Number, default: 100 },
    fit: { type: String, enum: ["OVERSIZED", "REGULAR", "BOXY"], default: "OVERSIZED" },
    hook: { type: String, default: "" },
    image: { type: String, required: true },
    images: { type: [String], default: [] },
    description: { type: String, default: "" },
    material: { type: String, default: "" },
    care: { type: String, default: "" },
    highlights: { type: String, default: "" },
    badge: { type: String, enum: ["BESTSELLER", "NEW", "LOW STOCK", "ALMOST GONE", "BACK SOON", ""], default: "" },
    rating: { type: Number, default: 4.8 },
    reviews: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

/* ─────────── COLLECTION ─────────── */
const collectionSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    tagline: { type: String, default: "" },
    description: { type: String, default: "" },
    image: { type: String, required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

/* ─────────── COUPON ─────────── */
const couponSchema = new Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    type: { type: String, enum: ["percent", "flat"], default: "percent" },
    value: { type: Number, required: true },
    minSubtotal: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
    expiresAt: { type: Date },
    usageLimit: { type: Number, default: 0 },
    usedCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

/* ─────────── BANNER ─────────── */
const bannerSchema = new Schema(
  {
    title: { type: String, required: true },
    text: { type: String, default: "" },
    image: { type: String, default: "" },
    href: { type: String, default: "" },
    placement: { type: String, enum: ["announcement", "flash", "hero"], default: "announcement" },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

/* ─────────── OFFER ─────────── */
const offerSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    code: { type: String, default: "" },
    endsAt: { type: Date },
    freeShipOver: { type: Number, default: 2999 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

/* ─────────── ORDER ─────────── */
const orderSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User" },
    items: [{ slug: String, name: String, price: Number, qty: Number, size: String, image: String }],
    subtotal: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    total: { type: Number, required: true },
    couponCode: { type: String, default: "" },
    status: { type: String, enum: ["pending", "paid", "shipped", "delivered", "cancelled"], default: "pending" },
    address: { type: Object },
  },
  { timestamps: true }
);

export type UserDoc = InferSchemaType<typeof userSchema>;
export type ProductDoc = InferSchemaType<typeof productSchema>;
export type CollectionDoc = InferSchemaType<typeof collectionSchema>;
export type CouponDoc = InferSchemaType<typeof couponSchema>;

export const User = models.User || model("User", userSchema);
export const Product = models.Product || model("Product", productSchema);
export const CollectionModel = models.Collection || model("Collection", collectionSchema);
export const Coupon = models.Coupon || model("Coupon", couponSchema);
export const Banner = models.Banner || model("Banner", bannerSchema);
export const Offer = models.Offer || model("Offer", offerSchema);
export const Order = models.Order || model("Order", orderSchema);

export default mongoose;
