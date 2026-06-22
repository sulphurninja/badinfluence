"use client";

import { ResourceManager, type Field } from "@/components/admin/resource-manager";

const fields: Field[] = [
  { name: "name", label: "NAME", type: "text", placeholder: "AURA HOODIE" },
  { name: "slug", label: "SLUG (url)", type: "text", placeholder: "aura-hoodie" },
  { name: "collection", label: "COLLECTION", type: "select", options: ["CLASSICS", "ANIME", "BRAINROT", "MEMES", "HIPHOP"] },
  { name: "price", label: "SALE PRICE (₹) — what they pay", type: "number" },
  { name: "compareAt", label: "ORIGINAL PRICE (₹) — shown struck-through", type: "number" },
  { name: "sold", label: "UNITS SOLD", type: "number" },
  { name: "total", label: "TOTAL STOCK", type: "number" },
  { name: "fit", label: "FIT", type: "select", options: ["OVERSIZED", "REGULAR", "BOXY"] },
  { name: "badge", label: "BADGE", type: "select", options: ["", "BESTSELLER", "NEW", "LOW STOCK", "ALMOST GONE", "BACK SOON"] },
  { name: "hook", label: "HOOK / ONE-LINER", type: "textarea" },
  { name: "image", label: "PRIMARY IMAGE (card + thumbnail)", type: "image" },
  { name: "images", label: "GALLERY IMAGES (product page)", type: "images" },
  { name: "description", label: "DESCRIPTION (long)", type: "textarea" },
  { name: "highlights", label: "HIGHLIGHTS (one per line)", type: "textarea" },
  { name: "material", label: "MATERIAL / FABRIC", type: "text", placeholder: "480 GSM brushed cotton" },
  { name: "care", label: "CARE INSTRUCTIONS", type: "textarea" },
  { name: "rating", label: "RATING (0–5)", type: "number" },
  { name: "reviews", label: "REVIEW COUNT", type: "number" },
  { name: "active", label: "ACTIVE (show on store)", type: "checkbox" },
];

export default function AdminProducts() {
  return (
    <ResourceManager
      title="PRODUCTS"
      endpoint="/api/products"
      dataKey="products"
      fields={fields}
      columns={["image", "name", "collection", "price", "compareAt", "sold", "total", "badge", "active"]}
      titleField="name"
    />
  );
}
