"use client";

import { ResourceManager, type Field } from "@/components/admin/resource-manager";

const fields: Field[] = [
  { name: "title", label: "TITLE", type: "text" },
  { name: "description", label: "DESCRIPTION", type: "textarea" },
  { name: "code", label: "LINKED CODE", type: "text", placeholder: "VILLAIN20" },
  { name: "freeShipOver", label: "FREE SHIP OVER (₹)", type: "number" },
  { name: "active", label: "ACTIVE", type: "checkbox" },
];

export default function AdminOffers() {
  return (
    <ResourceManager
      title="OFFERS"
      endpoint="/api/offers"
      dataKey="items"
      fields={fields}
      columns={["title", "code", "freeShipOver", "active"]}
      titleField="title"
    />
  );
}
