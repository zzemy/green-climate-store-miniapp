"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { productCoverMap } from "@/lib/brand-assets";
import {
  getSupportRouteByCategory,
  type Product,
} from "@/lib/products";
import { realPhotoMap } from "@/lib/real-photos";

type ProductCatalogProps = {
  products: Product[];
  categories: string[];
};

const categoryIconMap: Record<string, string> = {
  全部: "/icons/ribbon-leaf.svg",
  低碳出行: "/icons/cate-mobility.svg",
  自然文创: "/icons/cate-culture.svg",
  公益联名: "/icons/cate-cobrand.svg",
  环保礼赠: "/icons/cate-gift.svg",
};

const categoryToneMap: Record<string, string> = {
  低碳出行: "from-[#eef5ec] to-[#edf3f1]",
  自然文创: "from-[#f2f4e8] to-[#eef2e7]",
  公益联名: "from-[#eef2e6] to-[#f3efe6]",
  环保礼赠: "from-[#eef1e6] to-[#f4f0e8]",
};

export function ProductCatalog({
  products,
  categories,
}: ProductCatalogProps) {
  const [activeCategory, setActiveCategory] = useState("全部");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const filteredProducts = useMemo(() => {
    const normalizedKeyword = searchTerm.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const categoryMatched =
        activeCategory === "全部" || product.category === activeCategory;

      const keywordMatched =
        normalizedKeyword.length === 0 ||
        [
          product.name,
          product.tag,
          product.category,
          product.description,
          product.impact,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedKeyword);

      return categoryMatched && keywordMatched;
    });

    const sorted = [...filtered];

    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name, "zh-CN"));
    }

    return sorted;
  }, [activeCategory, products, searchTerm, sortBy]);

  return (
    <section id="products" className="mt-6">
      <div className="mb-4 flex flex-col gap-3 px-1">
        <div>
          <p className="section-kicker">Selected Goods</p>
          <h3 className="section-title">先按使用场景找，再看支持去向</h3>
          <p className="section-copy">
            分类代表使用场景，商品卡会继续标明它连接到哪一个公益项目或合作计划。
          </p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-foreground/65">
            当前共 {filteredProducts.length} 件商品
          </span>
          {(activeCategory !== "全部" || searchTerm.length > 0 || sortBy !== "default") ? (
            <button
              type="button"
              onClick={() => {
                setActiveCategory("全部");
                setSearchTerm("");
                setSortBy("default");
              }}
              className="text-sm font-semibold text-primary"
            >
              清除筛选
            </button>
          ) : null}
        </div>
      </div>

      <div className="soft-card rounded-[1.75rem] p-4">
        <div className="rounded-[1.35rem] bg-secondary/65 p-4">
          <p className="text-sm font-semibold text-primary">找商品建议</p>
          <p className="mt-2 text-sm leading-6 text-foreground/72">
            先按分类缩小范围，再用关键词补充搜索。商品卡里会继续告诉你“这件商品支持哪一个项目”。
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((category) => {
            const isActive = category === activeCategory;

            return (
              <Button
                key={category}
                variant={isActive ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={
                  isActive
                    ? "h-10 rounded-full px-3.5 text-[13px]"
                    : "h-10 rounded-full border-white/70 bg-white/90 px-3.5 text-[13px] text-foreground/72 shadow-none hover:bg-secondary"
                }
              >
                <Image src={categoryIconMap[category] ?? "/icons/ribbon-leaf.svg"} alt="" width={16} height={16} className="size-4 rounded-full" aria-hidden />
                {category}
              </Button>
            );
          })}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-[1.4fr_1fr]">
          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-foreground/75">
              搜索商品
            </span>
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="搜索商品名、分类、标签"
              className="h-11 rounded-2xl border border-border bg-white px-4 text-sm text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium text-foreground/75">
              排序方式
            </span>
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="h-11 rounded-2xl border border-border bg-white px-4 text-sm text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
            >
              <option value="default">默认排序</option>
              <option value="price-asc">价格从低到高</option>
              <option value="price-desc">价格从高到低</option>
              <option value="name">按名称排序</option>
            </select>
          </label>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="mt-4 grid gap-4">
          {filteredProducts.map((product, index) => (
            <article key={product.name} className="soft-card rounded-[1.75rem] p-4">
              <div className="relative overflow-hidden rounded-[1.4rem] border border-border">
                <Image
                  src={realPhotoMap[product.slug] ?? productCoverMap[product.slug] ?? "/covers/notebook.svg"}
                  alt={`${product.name} 商品照片`}
                  width={1200}
                  height={900}
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className={`aspect-[16/10] w-full object-cover bg-linear-to-br ${categoryToneMap[product.category] ?? "from-secondary to-white"}`}
                />
                <div className="absolute left-3 top-3 rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-primary shadow-sm">
                  绿色精选
                </div>
                <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#273827]/34 to-transparent" />
                <div className="absolute bottom-3 right-3 flex size-11 items-center justify-center rounded-full bg-white/92 shadow-sm">
                  <Image src={categoryIconMap[product.category] ?? "/icons/ribbon-leaf.svg"} alt="" width={22} height={22} className="size-[22px] rounded-full" aria-hidden />
                </div>
                <div className="absolute bottom-3 left-3 rounded-full bg-[#f9fbf5]/90 px-3 py-1 text-[11px] font-medium text-foreground/78 backdrop-blur">
                  公益联动
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground/75">
                  {product.category}
                </span>
              </div>

              <div className="mt-5 flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h4 className="text-pretty text-[1.35rem] leading-[1.35] font-bold text-foreground">
                    {product.name}
                  </h4>
                  <p className="mt-2 text-sm leading-6 font-medium text-primary">
                    {product.tag}
                  </p>
                </div>
                <strong className="shrink-0 text-[1.75rem] leading-none font-black text-primary">
                  ¥{product.price}
                </strong>
              </div>

              <p className="mt-3 line-clamp-2 text-pretty text-sm leading-7 text-foreground/72">
                {product.description}
              </p>

              {(() => {
                const supportRoute = getSupportRouteByCategory(product.category);

                return (
                  <div className="mt-4 grid gap-3 sm:grid-cols-[0.95fr_1.05fr]">
                    <div className="rounded-[1.2rem] bg-secondary/70 px-4 py-3">
                      <p className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
                        商品亮点
                      </p>
                      <p className="mt-2 text-sm font-medium leading-6 text-foreground">
                        {product.tag}
                      </p>
                    </div>

                    <Link
                      href={`/projects/${supportRoute?.projectSlug ?? ""}`}
                      className="rounded-[1.2rem] border border-border bg-[#fafbf7] px-4 py-3 transition hover:bg-secondary/45"
                    >
                      <p className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
                        支持去向
                      </p>
                      <p className="mt-2 text-sm font-semibold leading-6 text-foreground">
                        {supportRoute?.projectName}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-foreground/65">
                        {supportRoute?.summary}
                      </p>
                    </Link>
                  </div>
                );
              })()}

              <div className="mt-3 rounded-[1.2rem] bg-secondary/55 px-4 py-3">
                <p className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">
                  公益反馈
                </p>
                <p className="mt-2 line-clamp-2 text-sm font-medium leading-6 text-foreground">
                  {product.impact}
                </p>
              </div>

              <Link
                href={`/products/${product.slug}`}
                className="mt-5 inline-flex w-full items-center justify-between rounded-full border border-border bg-white px-4 py-3 text-sm font-semibold text-foreground shadow-[0_8px_18px_rgba(76,96,81,0.05)] transition hover:bg-secondary"
              >
                <span>查看商品详情</span>
                <span className="text-primary">→</span>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-[1.75rem] border border-dashed border-border bg-white p-8 text-center">
          <p className="text-lg font-semibold text-foreground">
            没找到匹配的商品
          </p>
          <p className="mt-2 text-sm text-foreground/70">
            可以尝试更换关键词、切换分类，或点击“清除筛选”重新开始。
          </p>
        </div>
      )}
    </section>
  );
}
