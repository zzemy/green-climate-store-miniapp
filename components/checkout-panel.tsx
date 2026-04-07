"use client";

import Image from "next/image";
import { useMemo } from "react";

import { Button } from "@/components/ui/button";
import { useShopStore } from "@/hooks/use-shop-store";
import { products } from "@/lib/products";
import { CheckoutForm } from "@/components/checkout-form";

import { productCoverMap } from "@/lib/brand-assets";
import { realPhotoMap } from "@/lib/real-photos";

export function CheckoutPanel() {
  const cart = useShopStore((state) => state.cart);

  const items = useMemo(
    () =>
      cart
        .map((item) => {
          const product = products.find((product) => product.slug === item.slug);

          if (!product) {
            return null;
          }

          return {
            ...product,
            quantity: item.quantity,
            subtotal: item.quantity * product.price,
          };
        })
        .filter(
          (
            item,
          ): item is (typeof products)[number] & {
            quantity: number;
            subtotal: number;
          } => item !== null,
        ),
    [cart],
  );

  const summary = useMemo(() => {
    const amount = items.reduce((sum, item) => sum + item.subtotal, 0);
    const donation = amount > 0 ? 8 : 0;
    const total = amount + donation;

    return { amount, donation, total };
  }, [items]);

  return (
    <section className="paper-panel rounded-[1.9rem] p-4">
      <div className="grid gap-5">
        <div>
          <p className="section-kicker">Checkout</p>
          <h1 className="section-title">结算页</h1>
          <p className="section-copy">
            当前为演示版结算页，
            已预留商品金额、公益加赠、配送信息与支付按钮位置。
          </p>
        </div>

        <div className="overflow-hidden rounded-[1.6rem] border border-border bg-card p-3 shadow-[0_16px_36px_rgba(76,96,81,0.08)]">
          <div className="relative">
            <Image
              src="/editorial-earth.svg"
              alt="结算与公益回执主题插画"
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
          <section className="soft-card p-5">
            <p className="section-kicker">订单商品</p>
            <div className="mt-4 flex flex-col gap-3">
              {items.length > 0 ? (
                items.map((item) => (
                  <article key={item.slug} className="rounded-[1.25rem] bg-[#fafbf7] p-4">
                    <div className="flex items-center gap-3">
                      <Image
                        src={realPhotoMap[item.slug] ?? productCoverMap[item.slug] ?? "/covers/notebook.svg"}
                        alt={`${item.name} 商品照片`}
                        width={1200}
                        height={900}
                        sizes="72px"
                        className="aspect-square h-18 w-18 rounded-[1rem] object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-4">
                          <div className="min-w-0">
                            <h2 className="text-pretty text-base leading-6 font-bold text-foreground">{item.name}</h2>
                            <p className="mt-1 text-sm text-foreground/70">数量：{item.quantity}</p>
                          </div>
                          <p className="shrink-0 text-lg font-black text-primary">¥{item.subtotal}</p>
                        </div>
                      </div>
                    </div>
                  </article>
                ))
              ) : (
                <div className="rounded-[1.25rem] bg-[#fafbf7] px-4 py-6 text-sm text-foreground/70">
                  当前没有待结算商品，请先回购物车添加商品。
                </div>
              )}
            </div>
          </section>

          <CheckoutForm />
        </div>

        <aside className="tinted-card p-5">
          <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">订单摘要</p>

          <div className="mt-5 flex items-center justify-between text-sm text-foreground/75">
            <span>商品金额</span>
            <span>¥{summary.amount}</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-sm text-foreground/75">
            <span>公益加赠</span>
            <span>¥{summary.donation}</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-sm text-foreground/75">
            <span>配送费</span>
            <span>¥0</span>
          </div>

          <div className="mt-5 rounded-[1.3rem] bg-white/85 p-4">
            <p className="text-sm font-medium text-primary">行动说明</p>
            <p className="mt-2 text-pretty text-sm leading-7 text-foreground/75">
              每一笔订单都可关联公益项目说明、减碳反馈与可持续包装选项。
            </p>
          </div>

          <div className="mt-5 rounded-[1.3rem] border border-border/80 bg-[#fafbf7] p-4 text-pretty text-sm leading-7 text-foreground/72">
            提交后，这次购买可沉淀为订单记录、公益支持去向与后续项目回执。
          </div>

          <div className="mt-5 flex items-center justify-between">
            <span className="text-base font-semibold text-foreground">合计</span>
            <span className="text-3xl font-black text-primary">¥{summary.total}</span>
          </div>

          <Button className="mt-5 w-full rounded-full" disabled={items.length === 0}>
            提交订单（下一步）
          </Button>
        </aside>
      </div>
    </section>
  );
}
