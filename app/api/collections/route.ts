import { crudFor } from "@/lib/crud";
import { CollectionModel } from "@/models";

const { list, create } = crudFor(() => CollectionModel);
export const GET = list;
export const POST = create;
