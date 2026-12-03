import { describe, expect, it } from "vitest";

import { getProductPhotoFrame } from "@/lib/product-image-frames";

describe("product image frames", () => {
  it("uses dress-focused cover crops by photo type", () => {
    const flatLay = getProductPhotoFrame(1, {});
    expect(flatLay.fit).toBe("cover");
    expect(flatLay.scale).toBeGreaterThan(1);

    const modelFront = getProductPhotoFrame(11, {});
    expect(modelFront.objectPosition).toContain("%");
    expect(Number.parseFloat(modelFront.objectPosition.split(" ")[1]!)).toBeLessThan(40);
  });
});