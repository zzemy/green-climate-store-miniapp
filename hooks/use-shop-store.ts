"use client";

import { create } from "zustand";

type CartItem = {
  slug: string;
  quantity: number;
};

type ShopState = {
  wishlist: string[];
  cart: CartItem[];
  toggleWishlist: (slug: string) => void;
  addToCart: (slug: string) => void;
  removeFromCart: (slug: string) => void;
  clearCart: () => void;
};

export const useShopStore = create<ShopState>((set) => ({
  wishlist: [],
  cart: [],
  toggleWishlist: (slug) =>
    set((state) => ({
      wishlist: state.wishlist.includes(slug)
        ? state.wishlist.filter((item) => item !== slug)
        : [...state.wishlist, slug],
    })),
  addToCart: (slug) =>
    set((state) => {
      const existing = state.cart.find((item) => item.slug === slug);

      if (existing) {
        return {
          cart: state.cart.map((item) =>
            item.slug === slug
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      }

      return {
        cart: [...state.cart, { slug, quantity: 1 }],
      };
    }),
  removeFromCart: (slug) =>
    set((state) => ({
      cart: state.cart
        .map((item) =>
          item.slug === slug
            ? { ...item, quantity: Math.max(item.quantity - 1, 0) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    })),
  clearCart: () => set({ cart: [] }),
}));
