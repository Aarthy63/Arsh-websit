import { products as baseProducts, type Product } from "@/data/products";

export function getNewArrivals(catalogue: Product[] = baseProducts, limit = 4): Product[] {
  return catalogue.filter((product) => product.isNew).slice(0, limit);
}

export function getBestSellers(catalogue: Product[] = baseProducts, limit = 4): Product[] {
  return [...catalogue].sort((a, b) => b.price - a.price).slice(0, limit);
}

export function getFeaturedProducts(catalogue: Product[], featuredSlugs: string[], limit = 4): Product[] {
  if (!featuredSlugs.length) return catalogue.filter((product) => product.isNew).slice(0, limit);
  const picked = featuredSlugs.map((slug) => catalogue.find((product) => product.slug === slug)).filter(Boolean) as Product[];
  return picked.slice(0, limit);
}

export function getCatalogueColors(catalogue: Product[] = baseProducts): string[] {
  return [...new Set(catalogue.map((product) => product.color))].sort((a, b) => a.localeCompare(b));
}

export function getPriceBounds(catalogue: Product[] = baseProducts) {
  const prices = catalogue.map((product) => product.price);
  if (!prices.length) return { min: 0, max: 0 };
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export function matchesPriceRange(price: number, min?: number, max?: number) {
  if (min != null && price < min) return false;
  if (max != null && price > max) return false;
  return true;
}