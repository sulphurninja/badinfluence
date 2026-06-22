import { dbConnect, hasDb } from "@/lib/db";
import { Product as ProductModel, CollectionModel } from "@/models";
import { PRODUCTS, COLLECTIONS, type Product, type Collection } from "@/lib/data";

type Raw = Record<string, unknown>;

function mapProduct(d: Raw): Product {
  const badge = (d.badge as string) || undefined;
  return {
    slug: d.slug as string,
    name: d.name as string,
    collection: d.collection as string,
    price: d.price as number,
    compareAt: (d.compareAt as number) || undefined,
    sold: (d.sold as number) ?? 0,
    total: (d.total as number) ?? 100,
    fit: (d.fit as Product["fit"]) ?? "OVERSIZED",
    hook: (d.hook as string) ?? "",
    image: d.image as string,
    images: (d.images as string[]) ?? [],
    description: (d.description as string) ?? "",
    material: (d.material as string) ?? "",
    care: (d.care as string) ?? "",
    highlights: (d.highlights as string) ?? "",
    badge: badge as Product["badge"],
    rating: (d.rating as number) ?? 4.8,
    reviews: (d.reviews as number) ?? 0,
  };
}

/** All active products — from DB if configured, else the static seed. */
export async function getAllProducts(): Promise<Product[]> {
  if (!hasDb) return PRODUCTS;
  try {
    await dbConnect();
    const docs = await ProductModel.find({ active: true }).sort({ createdAt: -1 }).lean();
    return docs.length ? (docs as Raw[]).map(mapProduct) : PRODUCTS;
  } catch {
    return PRODUCTS;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (hasDb) {
    try {
      await dbConnect();
      const doc = await ProductModel.findOne({ slug }).lean();
      if (doc) return mapProduct(doc as Raw);
    } catch {
      /* fall through */
    }
  }
  return PRODUCTS.find((p) => p.slug === slug) ?? null;
}

export async function getCollections(): Promise<Collection[]> {
  if (!hasDb) return COLLECTIONS;
  try {
    await dbConnect();
    const docs = await CollectionModel.find().sort({ order: 1 }).lean();
    if (docs.length) {
      return (docs as Raw[]).map((d) => ({
        slug: d.slug as string,
        name: d.name as string,
        tagline: (d.tagline as string) ?? "",
        description: (d.description as string) ?? "",
        image: d.image as string,
      }));
    }
  } catch {
    /* fall through */
  }
  return COLLECTIONS;
}
