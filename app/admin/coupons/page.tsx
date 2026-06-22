"use client";

import { ResourceManager, type Field } from "@/components/admin/resource-manager";

const fields: Field[] = [
  { name: "code", label: "CODE", type: "text", placeholder: "VILLAIN20" },
  { name: "type", label: "TYPE", type: "select", options: ["percent", "flat"] },
  { name: "value", label: "VALUE (% or ₹)", type: "number" },
  { name: "minSubtotal", label: "MIN SUBTOTAL (₹)", type: "number" },
  { name: "usageLimit", label: "USAGE LIMIT (0 = ∞)", type: "number" },
  { name: "active", label: "ACTIVE", type: "checkbox" },
];

export default function AdminCoupons() {
  return (
    <ResourceManager
      title="COUPONS"
      endpoint="/api/coupons"
      dataKey="items"
      fields={fields}
      columns={["code", "type", "value", "minSubtotal", "usedCount", "active"]}
      titleField="code"
    />
  );
}
