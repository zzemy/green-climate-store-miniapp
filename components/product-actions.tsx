"use client";

import Image from "next/image";

import { Button } from "@/components/ui/button";
import { navBadgeMap } from "@/lib/brand-assets";
import { useShopStore } from "@/hooks/use-shop-store";

type ProductActionsProps = {
  slug: string;
};

export function ProductActions({ slug }: ProductActionsProps) {
  const wishlist = useShopStore((state) => state.wishlist);
  const cart = useShopStore((state) => state.cart);
  const toggleWishlist = useShopStore((state) => state.toggleWishlist);
  const addToCart = useShopStore((state) => state.addToCart);
  const removeFromCart = useShopStore((state) => state.removeFromCart);

  const wished = wishlist.includes(slug);
  const cartItem = cart.find((item) => item.slug === slug);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Button className="flex-1 rounded-full shadow-[0_10px_22px_rgba(76,96,81,0.12)]" onClick={() => addToCart(slug)}>
        <Image src={navBadgeMap["购物车"]} alt="" width={18} height={18} className="size-[18px] rounded-full" aria-hidden />
        加入购物车
      </Button>
      <Button
        variant={wished ? "default" : "outline"}
        className="flex-1 rounded-full bg-white/92"
        onClick={() => toggleWishlist(slug)}
      >
        <Image src={navBadgeMap["心愿单"]} alt="" width={18} height={18} className="size-[18px] rounded-full" aria-hidden />
        {wished ? "已加入心愿单" : "加入心愿单"}
      </Button>
      {cartItem ? (
        <Button
          variant="outline"
          className="rounded-full bg-white/92"
          onClick={() => removeFromCart(slug)}
        >
          减少 1 件
        </Button>
      ) : null}
    </div>
  );
}
