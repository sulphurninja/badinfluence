import { crudFor } from "@/lib/crud";
import { Banner } from "@/models";

const { update, remove } = crudFor(() => Banner);
export const PUT = update;
export const DELETE = remove;
