export const WHATSAPP_NUMBER = "919923358809";
export const CONTACT_PHONE = "+91 9923358809";
export const CONTACT_EMAIL = "bushraazsharif@gmail.com";

/** ARSH by Bushraa Sharif social profile (no trailing slash duplication). */
export const INSTAGRAM_HANDLE = "@arshbybushraasharif_";
export const INSTAGRAM_URL = "https://www.instagram.com/arshbybushraasharif_/";

export type EnquiryProduct = {
  name: string;
  code: string;
};

export function buildWhatsAppUrl(message: string) {
  const destination = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : "https://wa.me/";
  return `${destination}?text=${encodeURIComponent(message)}`;
}

export type OrderEnquiryDetails = {
  quantity: number;
  size: string;
  postcode: string;
  notes: string;
};

export function buildProductEnquiry(product: EnquiryProduct, details?: OrderEnquiryDetails) {
  const options = details ? `\nQuantity: ${details.quantity}\nPreferred size / option: ${details.size}\nDelivery postcode: ${details.postcode.trim() || "To be shared"}${details.notes.trim() ? `\nNotes: ${details.notes.trim()}` : ""}\n` : "";
  return `Hello ARSH by Bushraa Sharif, I'm interested in ${product.name} (${product.code}).${options} Please share the final price, availability, fabric and included pieces, measurements, payment options, delivery charges and estimated delivery time, and return/exchange terms before I confirm my order.`;
}

export type ListEnquiryItem = EnquiryProduct & { details?: OrderEnquiryDetails };

function formatItemDetails(details?: OrderEnquiryDetails) {
  if (!details) return "";
  const lines = [
    `  Quantity: ${details.quantity}`,
    `  Preferred size / option: ${details.size}`,
    `  Delivery postcode: ${details.postcode.trim() || "To be shared"}`,
  ];
  if (details.notes.trim()) lines.push(`  Notes: ${details.notes.trim()}`);
  return `\n${lines.join("\n")}`;
}

export function buildListEnquiry(products: EnquiryProduct[] | ListEnquiryItem[]) {
  const items = products
    .map((product) => `• ${product.name} (${product.code})${formatItemDetails("details" in product ? product.details : undefined)}`)
    .join("\n");
  return `Hello ARSH by Bushraa Sharif, I would like to enquire about:\n${items}\n\nPlease share the final price, availability, fabric and included pieces, measurements, payment options, delivery charges and estimated delivery time for each item before I confirm my order.`;
}

export function sampleCartSubtotal(items: { price: number; quantity: number }[]) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
