/** @deprecated Use useShoppingStore — kept for older imports during transition */
import { useShoppingStore } from "@/hooks/use-shopping-store";

export { ShoppingProvider as EnquiryProvider } from "@/hooks/use-shopping-store";

export function useEnquiryList() {
  const store = useShoppingStore();
  return {
    slugs: store.cartSlugs,
    isReady: store.isReady,
    isOpen: store.cartOpen,
    setIsOpen: store.setCartOpen,
    add: store.addToCart,
    remove: store.removeFromCart,
    clear: store.clearCart,
    has: store.inCart,
  };
}