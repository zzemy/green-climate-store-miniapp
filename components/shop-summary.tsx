"use client";

import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { navBadgeMap } from "@/lib/brand-assets";
import { useShopStore } from "@/hooks/use-shop-store";

const quickLinks = [
  {
    href: "/wishlist",
    label: "心愿单",
    note: "把喜欢的绿色商品先留下来",
  },
  {
    href: "/cart",
    label: "购物车",
    note: "继续整理这次想支持的行动清单",
  },
  {
    href: "/profile",
    label: "我的",
    note: "查看订单、积分与公益记录",
  },
] as const;

export function ShopSummary() {
  const wishlistCount = useShopStore((state) => state.wishlist.length);
  const cartItems = useShopStore((state) => state.cart);
  const clearCart = useShopStore((state) => state.clearCart);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section className="mt-6 grid gap-4">
      <div className="soft-card p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-primary">逛完之后继续处理</p>
            <p className="mt-2 text-sm leading-6 text-foreground/70">
              收藏、加购和查看订单都收在这里，不挡住前面的找商品流程。
            </p>
          </div>
          <Link href="/projects" className="shrink-0 text-sm font-semibold text-primary">
            看订单去向 →
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-[1.2rem] bg-secondary/65 p-4">
            <div className="flex items-center gap-2 text-primary">
              <Image src={navBadgeMap["心愿单"]} alt="" width={18} height={18} className="size-[18px] rounded-full" aria-hidden />
              <p className="text-sm font-semibold">心愿单</p>
            </div>
            <p className="mt-3 text-3xl font-black text-foreground">{wishlistCount}</p>
            <p className="mt-2 text-xs leading-5 text-foreground/62">先把感兴趣的商品留住。</p>
          </div>

          <div className="rounded-[1.2rem] bg-secondary/65 p-4">
            <div className="flex items-center gap-2 text-primary">
              <Image src={navBadgeMap["购物车"]} alt="" width={18} height={18} className="size-[18px] rounded-full" aria-hidden />
              <p className="text-sm font-semibold">购物车</p>
            </div>
            <p className="mt-3 text-3xl font-black text-foreground">{cartCount}</p>
            <p className="mt-2 text-xs leading-5 text-foreground/62">准备好后继续去结算。</p>
          </div>
        </div>
      </div>

      <div className="tinted-card p-5">
        <p className="text-sm font-semibold text-primary">快捷入口</p>
        <p className="mt-3 text-sm leading-6 text-foreground/70">
          需要继续处理收藏、购物车或个人记录时，再进入对应页面。
        </p>

        <div className="mt-4 grid gap-2">
          {quickLinks.map(({ href, label, note }) => (
            <Link
              key={href}
              href={href}
              aria-label={label}
              className="flex items-center justify-between rounded-[1.15rem] border border-border/80 bg-white/92 px-4 py-3 transition hover:bg-white"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-secondary text-primary">
                  <Image src={navBadgeMap[label]} alt="" width={20} height={20} className="size-5 rounded-full" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">{label}</p>
                  <p className="text-pretty text-xs leading-5 text-foreground/58">{note}</p>
                </div>
              </div>
              <span className="text-sm text-primary">→</span>
            </Link>
          ))}
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="mt-3 rounded-full text-foreground/70"
          onClick={clearCart}
        >
          清空购物车
        </Button>
      </div>
    </section>
  );
}
