"use client";

import { ResourceManager, type Field } from "@/components/admin/resource-manager";

const fields: Field[] = [
  { name: "name", label: "NAME (shown on cards, e.g. CLASSICS)", type: "text" },
  { name: "slug", label: "SLUG (url, e.g. classics)", type: "text" },
  { name: "tagline", label: "TAGLINE", type: "text", placeholder: "THE FOUNDATION." },
  { name: "description", label: "DESCRIPTION", type: "textarea" },
  { name: "image", label: "COVER IMAGE", type: "image" },
  { name: "order", label: "SORT ORDER", type: "number" },
];

export default function AdminCollections() {
  return (
    <ResourceManager
      title="COLLECTIONS"
      endpoint="/api/collections"
      dataKey="items"
      fields={fields}
      columns={["image", "name", "slug", "tagline", "order"]}
      titleField="name"
    />
  );
}
