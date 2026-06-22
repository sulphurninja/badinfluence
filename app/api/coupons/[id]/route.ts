import { crudFor } from "@/lib/crud";
import { Coupon } from "@/models";

const { update, remove } = crudFor(() => Coupon);
export const PUT = update;
export const DELETE = remove;
