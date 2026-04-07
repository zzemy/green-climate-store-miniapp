import Link from "next/link";

import { ProductCatalog } from "@/components/product-catalog";
import { ShopSummary } from "@/components/shop-summary";
import { Button } from "@/components/ui/button";
import { catalogCategories, products } from "@/lib/products";

export default function ShopPage() {
  return (
    <main className="page-canvas">
      <div className="mx-auto flex max-w-[430px] flex-col px-4 py-5">
        <Button asChild variant="link" className="h-auto w-fit px-0 text-foreground/70">
          <Link href="/">← 返回首页</Link>
        </Button>

        <section className="paper-panel mt-4 rounded-[2rem] p-4">
          <div>
            <p className="section-kicker">Shop</p>
            <h1 className="section-title">绿色商店</h1>
            <p className="section-copy">
              先把找商品这件事做简单。
              你可以先按场景筛选，再在商品卡里确认这笔订单支持哪一个公益方向。
            </p>
          </div>

          <ProductCatalog products={products} categories={[...catalogCategories]} />

          <ShopSummary />
        </section>
      </div>
    </main>
  );
}
