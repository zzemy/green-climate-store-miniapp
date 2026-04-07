"use client";

import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { useShopStore } from "@/hooks/use-shop-store";
import { products } from "@/lib/products";

import { productCoverMap } from "@/lib/brand-assets";
import { realPhotoMap } from "@/lib/real-photos";

export function WishlistPanel() {
  const wishlist = useShopStore((state) => state.wishlist);
  const toggleWishlist = useShopStore((state) => state.toggleWishlist);
  const addToCart = useShopStore((state) => state.addToCart);

  const wishlistItems = products.filter((product) =>
    wishlist.includes(product.slug),
  );

  return (
    <section className="paper-panel rounded-[1.9rem] p-4">
      <div className="grid gap-5">
        <div>
          <p className="section-kicker">Wishlist</p>
          <h1 className="section-title">绿色心愿单</h1>
          <p className="section-copy">
            收藏你关注的可持续商品，
            把喜欢先留下来，再把喜欢变成下一次绿色行动。
          </p>
        </div>
        <div className="overflow-hidden rounded-[1.6rem] border border-border bg-card p-3 shadow-[0_16px_36px_rgba(76,96,81,0.08)]">
          <div className="relative">
            <Image
              src="/editorial-community.svg"
              alt="心愿单与绿色礼物主题插画"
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
        {wishlistItems.length > 0 ? (
          wishlistItems.map((item) => (
            <article key={item.slug} className="soft-card p-4">
              <div className="relative overflow-hidden rounded-[1.25rem] border border-border bg-secondary/55">
                <Image
                  src={realPhotoMap[item.slug] ?? productCoverMap[item.slug] ?? "/covers/notebook.svg"}
                  alt={`${item.name} 商品照片`}
                  width={1200}
                  height={900}
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="paper-note absolute left-3 top-3">已收藏</div>
                <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-[#243325]/28 to-transparent" />
              </div>

              <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                {item.category}
              </p>
              <h2 className="mt-3 text-pretty text-[1.3rem] leading-[1.35] font-bold text-foreground">{item.name}</h2>
              <p className="mt-2 text-sm font-medium text-primary">{item.tag}</p>
              <p className="mt-3 text-pretty text-sm leading-7 text-foreground/70">{item.description}</p>
              <p className="mt-4 text-2xl font-black text-primary">¥{item.price}</p>

              <div className="mt-5 flex flex-col gap-3">
                <Button className="rounded-full" onClick={() => addToCart(item.slug)}>
                  加入绿色行动清单
                </Button>
                <Button
                  variant="outline"
                  className="rounded-full bg-white/92"
                  onClick={() => toggleWishlist(item.slug)}
                >
                  移出心愿单
                </Button>
                <Link
                  href={`/products/${item.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
                >
                  查看行动详情 <span aria-hidden>→</span>
                </Link>
              </div>
            </article>
          ))
        ) : (
          <div className="col-span-full soft-card p-8 text-center">
            <p className="text-lg font-semibold text-foreground">还没有收藏任何商品</p>
            <p className="mt-2 text-sm text-foreground/70">
              去首页挑选喜欢的绿色文创，把关注变成真实支持。
            </p>
            <Button asChild className="mt-4 rounded-full">
              <Link href="/shop">去逛绿色商品</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
