import { crudFor } from "@/lib/crud";
import { Banner } from "@/models";

const { list, create } = crudFor(() => Banner);
export const GET = list;
export const POST = create;
