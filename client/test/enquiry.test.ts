import { describe, expect, it } from "vitest";

import { buildListEnquiry, buildProductEnquiry, buildWhatsAppUrl, CONTACT_EMAIL } from "@/lib/enquiry";

describe("WhatsApp enquiries", () => {
  it("sends quantity, size, delivery postcode and requests with the selected product", () => {
    const message = buildProductEnquiry({ name: "Neel Blue Embroidered Set", code: "ARSH-001" }, { quantity: 2, size: "M", postcode: "400001", notes: "Please confirm sleeve length" });
    const decoded = new URL(buildWhatsAppUrl(message)).searchParams.get("text");
    expect(decoded).toContain("ARSH-001");
    expect(decoded).toContain("Quantity: 2");
    expect(decoded).toContain("Preferred size / option: M");
    expect(decoded).toContain("Delivery postcode: 400001");
    expect(decoded).toContain("Please confirm sleeve length");
  });
  it("sends enquiries to the store's Indian WhatsApp number", () => {
    expect(new URL(buildWhatsAppUrl("Product enquiry")).pathname).toBe("/919923358809");
  });

  it("uses the owner's supplied customer email", () => {
    expect(CONTACT_EMAIL).toBe("bushraazsharif@gmail.com");
  });

  it("includes the selected product name and code in a product enquiry", () => {
    const message = buildProductEnquiry({ name: "Neel Blue Embroidered Set", code: "ARSH-001" });

    expect(message).toContain("Neel Blue Embroidered Set");
    expect(message).toContain("ARSH-001");
    expect(message).toContain("price");
  });

  it("includes every selected item in a shared enquiry", () => {
    const message = buildListEnquiry([
      { name: "Neel Blue Embroidered Set", code: "ARSH-001" },
      { name: "Mauve Noor Embroidered Set", code: "ARSH-002" },
    ]);

    expect(message).toContain("• Neel Blue Embroidered Set (ARSH-001)");
    expect(message).toContain("• Mauve Noor Embroidered Set (ARSH-002)");
  });

  it("includes cart line order details in a multi-item enquiry", () => {
    const message = buildListEnquiry([
      {
        name: "Neel Blue Embroidered Set",
        code: "ARSH-001",
        details: { quantity: 2, size: "M", postcode: "400001", notes: "Faster delivery if possible" },
      },
    ]);

    expect(message).toContain("Quantity: 2");
    expect(message).toContain("Preferred size / option: M");
    expect(message).toContain("Faster delivery if possible");
  });

  it("opens WhatsApp with a safely encoded message", () => {
    const url = buildWhatsAppUrl("Hello ARSH\nARSH-001 & ARSH-002");

    expect(url).toMatch(/^https:\/\/wa\.me\//);
    expect(url).toContain("text=Hello%20ARSH%0AARSH-001%20%26%20ARSH-002");
  });
});
