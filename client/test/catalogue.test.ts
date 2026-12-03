import { describe, expect, it } from "vitest";

import {
  CATALOGUE_PHOTO_MAX,
  collections,
  formatProductPrice,
  getCollectionId,
  productPhoto,
  productPhotoSources,
  products,
} from "@/data/products";

describe("ARSH product catalogue", () => {
  it("places stitched everyday, stitched festive and unstitched products in their matching collections", () => {
    expect(collections.map((collection) => collection.id)).toEqual(["stitched-lawn", "stitched-formals", "unstitched-lawn"]);
    for (const product of products) {
      const expected = product.category === "unstitched" ? "unstitched-lawn" : product.occasion === "Festive" ? "stitched-formals" : "stitched-lawn";
      expect(getCollectionId(product)).toBe(expected);
    }
  });
  it("gives every product a positive temporary rupee price", () => {
    expect(products).toHaveLength(6);
    for (const product of products) {
      expect(Number.isInteger(product.price)).toBe(true);
      expect(product.price).toBeGreaterThan(0);
    }
  });

  it("formats sample prices in Indian rupees", () => {
    expect(formatProductPrice(2499)).toBe("₹2,499");
  });

  it("uses only the ten catalogue product photos", () => {
    const photos = products.flatMap((product) => product.photos);

    expect(photos.length).toBeGreaterThan(0);
    expect(Math.min(...photos)).toBe(1);
    expect(Math.max(...photos)).toBe(CATALOGUE_PHOTO_MAX);
    for (const photo of photos) {
      expect(photo).toBeGreaterThanOrEqual(1);
      expect(photo).toBeLessThanOrEqual(CATALOGUE_PHOTO_MAX);
    }
  });

  it("gives every product a unique link and product code", () => {
    expect(new Set(products.map((product) => product.slug)).size).toBe(products.length);
    expect(new Set(products.map((product) => product.code)).size).toBe(products.length);
  });

  it("resolves an uploaded image URL for every gallery photo", () => {
    for (const product of products) {
      for (const photo of product.photos) {
        expect(productPhoto(photo)).toMatch(/^\/images\/products\/product-\d{2}-cutout\.webp$/);
        expect(productPhotoSources(photo).length).toBeGreaterThanOrEqual(1);
      }
    }
  });
});
