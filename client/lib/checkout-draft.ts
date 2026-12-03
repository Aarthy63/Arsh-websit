export type CheckoutDraft = {
  fullName: string;
  phone: string;
  email: string;
  shippingAddress: string;
  shippingCity: string;
  shippingPostcode: string;
  billingSameAsShipping: boolean;
  billingAddress: string;
  deliveryMethod: "standard" | "express";
  couponCode: string;
  paymentMethod: "whatsapp" | "upi" | "card" | "netbanking";
};

export const CHECKOUT_DRAFT_KEY = "arsh-checkout-draft-v1";

export function defaultCheckoutDraft(): CheckoutDraft {
  return {
    fullName: "",
    phone: "",
    email: "",
    shippingAddress: "",
    shippingCity: "",
    shippingPostcode: "",
    billingSameAsShipping: true,
    billingAddress: "",
    deliveryMethod: "standard",
    couponCode: "",
    paymentMethod: "whatsapp",
  };
}

export function loadCheckoutDraft(): CheckoutDraft {
  try {
    const raw = window.localStorage.getItem(CHECKOUT_DRAFT_KEY);
    if (!raw) return defaultCheckoutDraft();
    return { ...defaultCheckoutDraft(), ...(JSON.parse(raw) as Partial<CheckoutDraft>) };
  } catch {
    return defaultCheckoutDraft();
  }
}

export function saveCheckoutDraft(draft: CheckoutDraft) {
  window.localStorage.setItem(CHECKOUT_DRAFT_KEY, JSON.stringify(draft));
}