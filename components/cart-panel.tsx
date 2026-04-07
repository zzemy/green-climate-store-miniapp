"use client";

import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { useShopStore } from "@/hooks/use-shop-store";
import { products } from "@/lib/products";

import { productCoverMap } from "@/lib/brand-assets";
import { realPhotoMap } from "@/lib/real-photos";

export function CartPanel() {
  const cart = useShopStore((state) => state.cart);
  const clearCart = useShopStore((state) => state.clearCart);
  const addToCart = useShopStore((state) => state.addToCart);
  const removeFromCart = useShopStore((state) => state.removeFromCart);

  const cartItems = cart
    .map((item) => {
      const product = products.find((product) => product.slug === item.slug);

      if (!product) {
        return null;
      }

      return {
        ...product,
        quantity: item.quantity,
      };
    })
    .filter(
      (
        item,
      ): item is (typeof products)[number] & {
        quantity: number;
      } => item !== null,
    );

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <section className="paper-panel rounded-[1.9rem] p-4">
      <div className="grid gap-5">
        <div>
          <p className="section-kicker">Cart</p>
          <h1 className="section-title">购物车</h1>
          <p className="section-copy">
            这里不是冷冰冰的待结算清单，
            而是你这次准备支持的绿色商品与公益行动合集。
          </p>
        </div>

        <div className="overflow-hidden rounded-[1.6rem] border border-border bg-card p-3 shadow-[0_16px_36px_rgba(76,96,81,0.08)]">
          <div className="relative">
            <Image
              src="/editorial-community.svg"
              alt="社区与绿色生活主题插画"
              width={1200}
              height={900}
              sizes="(max-width: 640px) 100vw, 50vw"
              className="h-44 w-full rounded-[1.3rem] object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-[#243325]/32 to-transparent" />
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4">
        <div className="flex flex-col gap-4">
          {cartItems.length > 0 ? (
            cartItems.map((item) => (
              <article key={item.slug} className="soft-card p-4">
                <div className="flex gap-3">
                  <div className="w-24 shrink-0">
                    <Image
                      src={realPhotoMap[item.slug] ?? productCoverMap[item.slug] ?? "/covers/notebook.svg"}
                      alt={`${item.name} 商品照片`}
                      width={1200}
                      height={900}
                      sizes="96px"
                      className="aspect-square h-24 w-24 rounded-[1.2rem] object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                          {item.category}
                        </p>
                        <h2 className="mt-2 text-pretty text-[1.2rem] leading-[1.35] font-bold text-foreground">
                          {item.name}
                        </h2>
                        <p className="mt-2 text-pretty text-sm leading-6 text-foreground/70">
                          {item.impact}
                        </p>
                        <Link
                          href={`/products/${item.slug}`}
                          className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                        >
                          查看详情 <span aria-hidden>→</span>
                        </Link>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="text-[1.6rem] leading-none font-black text-primary">¥{item.price}</p>
                        <p className="mt-2 text-sm text-foreground/70">
                          数量：{item.quantity}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <Button
                        variant="outline"
                        className="rounded-full px-4"
                        onClick={() => removeFromCart(item.slug)}
                      >
                        -1
                      </Button>
                      <Button
                        className="rounded-full px-4"
                        onClick={() => addToCart(item.slug)}
                      >
                        +1
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="soft-card p-8 text-center">
              <p className="text-lg font-semibold text-foreground">购物车还是空的</p>
              <p className="mt-2 text-sm text-foreground/70">
                去首页添加绿色商品，后续这里可继续接入结算、地址与公益回执流程。
              </p>
              <Button asChild className="mt-4 rounded-full">
                <Link href="/shop">去逛商品</Link>
              </Button>
            </div>
          )}
        </div>

        <aside className="soft-card p-5">
          <div className="flex items-center justify-between">
            <p className="section-kicker">Summary</p>
            <Button variant="outline" className="rounded-full" onClick={clearCart}>
              清空购物车
            </Button>
          </div>

          <div className="mt-4 space-y-3 text-sm text-foreground/70">
            <div className="flex items-center justify-between">
              <span>商品件数</span>
              <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>预计商品总额</span>
              <span>¥{total}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>公益反馈</span>
              <span>可同步记录</span>
            </div>
          </div>

          <div className="mt-5 rounded-[1.35rem] bg-secondary/70 p-4 text-pretty text-sm leading-7 text-foreground/75">
            这里后续可接入地址管理、发票、优惠券、捐助附加项与支付流程。
          </div>

          <div className="mt-5 rounded-[1.35rem] border border-border bg-[#fafbf7] p-4">
            <p className="text-sm font-semibold text-foreground">这是一次怎样的下单</p>
            <p className="mt-2 text-pretty text-sm leading-6 text-foreground/68">
              不只是购买商品，也是在支持自然教育、低碳传播与更长期的公益行动。
            </p>
          </div>

          <Button asChild className="mt-5 w-full rounded-full" disabled={cartItems.length === 0}>
            <a href={cartItems.length === 0 ? undefined : "/checkout"}>去结算（下一步）</a>
          </Button>
        </aside>
      </div>
    </section>
  );
}
