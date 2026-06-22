import { crudFor } from "@/lib/crud";
import { CollectionModel } from "@/models";

const { update, remove } = crudFor(() => CollectionModel);
export const PUT = update;
export const DELETE = remove;
