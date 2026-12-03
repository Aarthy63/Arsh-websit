import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { getProduct } from "@/data/products";
import {
  defaultCartLineDetails,
  migrateLegacyEnquiryList,
  parseShoppingSnapshot,
  SHOPPING_STORAGE_KEY,
  type CartLineDetails,
  type CartRecord,
  type ShoppingSnapshot,
} from "@/lib/shopping-storage";

type ShoppingContextValue = {
  isReady: boolean;
  cart: CartRecord;
  wishlist: string[];
  cartSlugs: string[];
  cartCount: number;
  wishlistCount: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  inCart: (slug: string) => boolean;
  inWishlist: (slug: string) => boolean;
  addToCart: (slug: string, details?: CartLineDetails) => void;
  updateCartLine: (slug: string, patch: Partial<CartLineDetails>) => void;
  removeFromCart: (slug: string) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  removeFromWishlist: (slug: string) => void;
  moveWishlistToCart: (slug: string) => void;
  getCartLine: (slug: string) => CartLineDetails | undefined;
};

const ShoppingContext = createContext<ShoppingContextValue | null>(null);

export function ShoppingProvider({ children }: { children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<ShoppingSnapshot>({ cart: {}, wishlist: [] });
  const [isReady, setIsReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(SHOPPING_STORAGE_KEY);
    let next = parseShoppingSnapshot(saved);
    if (!saved) {
      next = migrateLegacyEnquiryList();
      for (const slug of Object.keys(next.cart)) {
        const product = getProduct(slug);
        if (product) next.cart[slug] = defaultCartLineDetails(product.category);
      }
    }
    setSnapshot(next);
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    window.localStorage.setItem(SHOPPING_STORAGE_KEY, JSON.stringify(snapshot));
  }, [isReady, snapshot]);

  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen]);

  const cartSlugs = useMemo(() => Object.keys(snapshot.cart), [snapshot.cart]);

  const addToCart = useCallback((slug: string, details?: CartLineDetails) => {
    const product = getProduct(slug);
    setSnapshot((current) => {
      const existing = current.cart[slug];
      const line =
        details ??
        existing ??
        (product ? defaultCartLineDetails(product.category) : defaultCartLineDetails("stitched"));
      return { ...current, cart: { ...current.cart, [slug]: line } };
    });
  }, []);

  const updateCartLine = useCallback((slug: string, patch: Partial<CartLineDetails>) => {
    setSnapshot((current) => {
      const existing = current.cart[slug];
      if (!existing) return current;
      return { ...current, cart: { ...current.cart, [slug]: { ...existing, ...patch } } };
    });
  }, []);

  const removeFromCart = useCallback((slug: string) => {
    setSnapshot((current) => {
      if (!current.cart[slug]) return current;
      const cart = { ...current.cart };
      delete cart[slug];
      return { ...current, cart };
    });
  }, []);

  const clearCart = useCallback(() => {
    setSnapshot((current) => ({ ...current, cart: {} }));
  }, []);

  const toggleWishlist = useCallback((slug: string) => {
    setSnapshot((current) => {
      const has = current.wishlist.includes(slug);
      const wishlist = has ? current.wishlist.filter((item) => item !== slug) : [...current.wishlist, slug];
      return { ...current, wishlist };
    });
  }, []);

  const removeFromWishlist = useCallback((slug: string) => {
    setSnapshot((current) => ({
      ...current,
      wishlist: current.wishlist.filter((item) => item !== slug),
    }));
  }, []);

  const moveWishlistToCart = useCallback(
    (slug: string) => {
      addToCart(slug);
      removeFromWishlist(slug);
    },
    [addToCart, removeFromWishlist],
  );

  const value = useMemo<ShoppingContextValue>(
    () => ({
      isReady,
      cart: snapshot.cart,
      wishlist: snapshot.wishlist,
      cartSlugs,
      cartCount: cartSlugs.length,
      wishlistCount: snapshot.wishlist.length,
      cartOpen,
      setCartOpen,
      inCart: (slug) => Boolean(snapshot.cart[slug]),
      inWishlist: (slug) => snapshot.wishlist.includes(slug),
      addToCart,
      updateCartLine,
      removeFromCart,
      clearCart,
      toggleWishlist,
      removeFromWishlist,
      moveWishlistToCart,
      getCartLine: (slug) => snapshot.cart[slug],
    }),
    [
      addToCart,
      cartOpen,
      cartSlugs,
      clearCart,
      isReady,
      moveWishlistToCart,
      removeFromCart,
      removeFromWishlist,
      snapshot.cart,
      snapshot.wishlist,
      toggleWishlist,
      updateCartLine,
    ],
  );

  return <ShoppingContext.Provider value={value}>{children}</ShoppingContext.Provider>;
}

export function useShoppingStore() {
  const context = useContext(ShoppingContext);
  if (!context) throw new Error("useShoppingStore must be used inside ShoppingProvider");
  return context;
}