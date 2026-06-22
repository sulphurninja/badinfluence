import { crudFor } from "@/lib/crud";
import { Offer } from "@/models";

const { list, create } = crudFor(() => Offer);
export const GET = list;
export const POST = create;
