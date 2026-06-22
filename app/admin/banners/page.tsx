"use client";

import { ResourceManager, type Field } from "@/components/admin/resource-manager";

const fields: Field[] = [
  { name: "title", label: "TITLE", type: "text" },
  { name: "text", label: "TEXT", type: "textarea" },
  { name: "placement", label: "PLACEMENT", type: "select", options: ["announcement", "flash", "hero"] },
  { name: "href", label: "LINK", type: "text", placeholder: "/drops" },
  { name: "image", label: "IMAGE", type: "image" },
  { name: "active", label: "ACTIVE", type: "checkbox" },
];

export default function AdminBanners() {
  return (
    <ResourceManager
      title="BANNERS"
      endpoint="/api/banners"
      dataKey="items"
      fields={fields}
      columns={["title", "placement", "active"]}
      titleField="title"
    />
  );
}
