import { collections, getCollectionId, type CollectionId, type Product } from "@/data/products";

export type AdminFolderId = CollectionId | "admin-added";

export type AdminFolder = {
  id: AdminFolderId;
  name: string;
  subtitle: string;
  /** Matches storefront shop search when linked */
  shopCollection?: CollectionId;
};

export const adminFolders: AdminFolder[] = [
  ...collections.map((collection) => ({
    id: collection.id,
    name: collection.name,
    subtitle: collection.subtitle,
    shopCollection: collection.id,
  })),
  {
    id: "admin-added",
    name: "Admin uploads",
    subtitle: "Products you added in this panel (not in base catalogue)",
  },
];

export function folderForProduct(product: Product, addedSlugs: Set<string>): AdminFolderId {
  if (addedSlugs.has(product.slug)) return "admin-added";
  return getCollectionId(product);
}

export function groupProductsByFolder(products: Product[], addedSlugs: string[]) {
  const added = new Set(addedSlugs);
  const groups = new Map<AdminFolderId, Product[]>();
  for (const folder of adminFolders) {
    groups.set(folder.id, []);
  }
  for (const product of products) {
    const id = folderForProduct(product, added);
    groups.get(id)?.push(product);
  }
  return adminFolders.map((folder) => ({
    folder,
    products: groups.get(folder.id) ?? [],
  }));
}

export function countByFolder(products: Product[], addedSlugs: string[]) {
  const grouped = groupProductsByFolder(products, addedSlugs);
  return grouped.map(({ folder, products: list }) => ({ folder, count: list.length }));
}