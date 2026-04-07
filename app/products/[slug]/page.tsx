import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";

import { ProductActions } from "@/components/product-actions";
import { Button } from "@/components/ui/button";
import { productCoverMap } from "@/lib/brand-assets";
import {
  getProductBySlug,
  getSupportRouteByCategory,
  products,
} from "@/lib/products";
import { realPhotoMap } from "@/lib/real-photos";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};


export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "商品未找到",
    };
  }

  return {
    title: `${product.name} | 绿色低碳公益文创商店`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const supportRoute = getSupportRouteByCategory(product.category);

  return (
    <main className="page-canvas">
      <div className="mx-auto flex max-w-[430px] flex-col px-4 py-5">
        <section className="paper-panel rounded-[2rem] p-4">
          <Button asChild variant="link" className="h-auto w-fit px-0 text-foreground/70">
            <Link href="/">← 返回首页</Link>
          </Button>

          <div className="mt-4 grid gap-4">
            <div className="editorial-dark rounded-[1.75rem] p-6 shadow-[0_18px_48px_rgba(79,95,77,0.18)]">
              <p className="text-sm tracking-[0.25em] uppercase text-white/70">
                Product Detail
              </p>
              <h1 className="mt-3 text-pretty text-[1.9rem] leading-[1.25] font-black">
                {product.name}
              </h1>
              <p className="mt-3 text-pretty text-sm leading-7 text-white/88">
                {product.description}
              </p>
              <div className="mt-5 overflow-hidden rounded-[1.4rem] border border-white/10">
                <div className="relative">
                  <Image
                    src={realPhotoMap[product.slug] ?? productCoverMap[product.slug] ?? "/covers/notebook.svg"}
                    alt={`${product.name} 真实商品照片`}
                    width={1200}
                    height={900}
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#203021]/42 to-transparent" />
                  <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-primary">
                    公益联动
                  </div>
                  <div className="absolute bottom-3 left-3 rounded-full bg-[#f8fbf3]/92 px-3 py-1 text-[11px] font-medium text-foreground/78">
                    自然材质 · 项目支持
                  </div>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs text-white/65">分类</p>
                  <p className="mt-2 text-base leading-6 font-semibold">{product.category}</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs text-white/65">标签</p>
                  <p className="mt-2 text-base leading-6 font-semibold">{product.tag}</p>
                </div>
              </div>
            </div>

            <div className="soft-card p-6">
              <p className="section-kicker">购买信息</p>
              <p className="mt-3 text-[2.2rem] leading-none font-black text-primary">¥{product.price}</p>
              <p className="mt-4 text-pretty text-sm leading-7 text-foreground/75">
                {product.impact}
              </p>
              <Link
                href={`/projects/${supportRoute?.projectSlug ?? ""}`}
                className="mt-4 block rounded-[1.3rem] border border-border bg-[#fafbf7] p-4 transition hover:bg-secondary/50"
              >
                <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  订单支持去向
                </p>
                <p className="mt-2 text-base font-semibold text-foreground">
                  {supportRoute?.projectName}
                </p>
                <p className="mt-2 text-sm leading-6 text-foreground/72">
                  {supportRoute?.summary}
                </p>
              </Link>
              <div className="mt-5 rounded-[1.3rem] bg-secondary/70 p-4">
                <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">购买后你会看到</p>
                <p className="mt-2 text-pretty text-sm leading-6 text-foreground/72">
                  商品回执、订单记录，以及 {supportRoute?.projectName} 的后续项目进展。
                </p>
              </div>
              <div className="mt-6">
                <ProductActions slug={product.slug} />
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-4">
            <article className="soft-card p-6">
              <p className="section-kicker">商品亮点</p>
              <div className="mt-4 flex flex-col gap-3">
                {product.details.map((detail) => (
                  <div
                    key={detail}
                    className="rounded-2xl bg-secondary/65 px-4 py-3 text-pretty text-sm leading-7 text-foreground"
                  >
                    {detail}
                  </div>
                ))}
              </div>
            </article>

            <article className="tinted-card p-6">
              <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">
                公益说明
              </p>
              <h2 className="mt-3 text-[1.45rem] leading-[1.35] font-bold text-foreground">
                让消费与行动形成闭环
              </h2>
              <p className="mt-4 text-pretty text-sm leading-7 text-foreground/72">
                这件商品会优先连接到 {supportRoute?.projectName}，
                你可以先确认支持方向，再决定是否加入购物车或收藏。
              </p>
              <Link href={`/projects/${supportRoute?.projectSlug ?? ""}`} className="mt-4 inline-flex text-sm font-semibold text-primary">
                去看对应项目详情 →
              </Link>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
