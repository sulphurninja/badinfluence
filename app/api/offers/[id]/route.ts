import { crudFor } from "@/lib/crud";
import { Offer } from "@/models";

const { update, remove } = crudFor(() => Offer);
export const PUT = update;
export const DELETE = remove;
