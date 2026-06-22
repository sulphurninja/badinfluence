import { crudFor } from "@/lib/crud";
import { Coupon } from "@/models";

const { list, create } = crudFor(() => Coupon);
export const GET = list;
export const POST = create;
