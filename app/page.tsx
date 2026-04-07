import Image from "next/image";
import Link from "next/link";

import { productCoverMap } from "@/lib/brand-assets";
import {
  getSupportRouteByCategory,
  impactProjects,
  products,
} from "@/lib/products";
import { realPhotoMap } from "@/lib/real-photos";

const trustStats = [
  { value: "36", label: "支持学校", iconSrc: "/icons/stat-school.svg" },
  { value: "12,480kg", label: "年度减碳", iconSrc: "/icons/stat-carbon.svg" },
  { value: "8", label: "长期项目", iconSrc: "/icons/stat-partner.svg" },
] as const;

const featuredCategories = [
  {
    label: "低碳出行",
    note: "通勤、骑行、重复使用",
    iconSrc: "/icons/cate-mobility.svg",
    tone: "soft-card rotate-[-1deg]",
  },
  {
    label: "自然文创",
    note: "记录、收藏、日常送礼",
    iconSrc: "/icons/cate-culture.svg",
    tone: "tinted-card rotate-[1.5deg]",
  },
  {
    label: "公益联名",
    note: "活动合作、机构联名",
    iconSrc: "/icons/cate-cobrand.svg",
    tone: "tinted-card rotate-[-1deg]",
  },
  {
    label: "环保礼赠",
    note: "企业礼盒、节日场景",
    iconSrc: "/icons/cate-gift.svg",
    tone: "soft-card rotate-[1deg]",
  },
] as const;

const featuredProducts = products.slice(0, 3);

export default function Home() {
  return (
    <main className="page-canvas">
      <div className="mx-auto flex min-h-screen max-w-[430px] flex-col px-4 py-4">
        <section className="paper-panel overflow-hidden rounded-[2rem]">
          <div className="px-4 py-5">
            <div className="grid gap-5">
              <div className="flex flex-col gap-5">
                <div className="hero-copy-block">
                  <div className="hero-ribbon">
                    <Image src="/icons/ribbon-leaf.svg" alt="" width={18} height={18} className="size-[18px] rounded-full" aria-hidden />
                    送礼、自用、活动采购都能更绿色
                  </div>
                  <h2 className="mini-title max-w-[11em]">
                    买一份喜欢的礼物，
                    <span className="text-primary"> 顺手支持真实公益。</span>
                  </h2>
                  <p className="mini-copy">
                    先挑商品，再看这笔订单支持到哪里。
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/shop#products"
                    className="editorial-dark rounded-[1.55rem] p-4 shadow-[0_14px_34px_rgba(79,95,77,0.18)]"
                  >
                    <p className="text-xs font-semibold tracking-[0.18em] text-white/68 uppercase">
                      Shop
                    </p>
                    <h2 className="mt-2 text-[1.15rem] leading-[1.35] font-bold">
                      先挑商品
                    </h2>
                    <p className="mt-2 text-xs leading-5 text-white/82">
                      按场景筛选，快速开始。
                    </p>
                    <span className="mt-4 inline-flex text-sm font-semibold text-[#eff5e8]">
                      去逛绿色商品
                    </span>
                  </Link>
                  <Link
                    href="/projects"
                    className="soft-card rounded-[1.55rem] p-4 transition hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(76,96,81,0.10)]"
                  >
                    <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                      Impact
                    </p>
                    <h2 className="mt-2 text-[1.15rem] leading-[1.35] font-bold text-foreground">
                      看订单去向
                    </h2>
                    <p className="mt-2 text-xs leading-5 text-foreground/72">
                      先理解商品和项目的对应关系。
                    </p>
                    <span className="mt-4 inline-flex text-sm font-semibold text-primary">
                      查看支持中的项目
                    </span>
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {trustStats.map((item) => (
                    <div key={item.label} className="tinted-card p-4 text-center">
                      <div className="mx-auto flex size-10 items-center justify-center rounded-full bg-white text-lg shadow-sm">
                        <Image src={item.iconSrc} alt="" width={22} height={22} className="size-[22px] rounded-full" aria-hidden />
                      </div>
                      <p className="mt-2 text-lg font-black text-foreground">{item.value}</p>
                      <p className="mt-1 text-[11px] leading-4 text-foreground/65">{item.label}</p>
                    </div>
                  ))}
                </div>

                <p className="text-xs leading-5 text-foreground/56">
                  截至 2026 年 3 月累计合作数据。
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {featuredCategories.map((item) => (
                    <Link
                      key={item.label}
                      href="/shop#products"
                      className={`${item.tone} flex min-h-[122px] items-start gap-3 px-3.5 py-4 shadow-[0_8px_20px_rgba(76,96,81,0.05)]`}
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/88 shadow-sm">
                        <Image src={item.iconSrc} alt="" width={22} height={22} className="size-[22px] rounded-full" aria-hidden />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold leading-5 text-foreground">{item.label}</p>
                        <p className="mt-1 text-[12px] leading-5 text-foreground/62">{item.note}</p>
                        <p className="mt-3 text-xs font-semibold text-primary">去这一类里找 →</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card shadow-[0_20px_48px_rgba(76,96,81,0.09)]">
                  <Image
                    src={realPhotoMap.hero}
                    alt="绿色公益主题封面图"
                    width={1200}
                    height={900}
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="aspect-[16/10] w-full object-cover"
                    priority
                  />
                  <div className="paper-note absolute left-4 top-4">
                    绿色礼物 · 公益回响 · 自然友好
                  </div>
                  <div className="border-t border-border/80 bg-[#f6f8f1] p-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-[1.25rem] bg-white px-4 py-3 shadow-[0_8px_18px_rgba(76,96,81,0.06)]">
                        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                          适合谁买
                        </p>
                        <p className="mt-2 text-sm font-medium leading-6 text-foreground/88">
                          自用、送礼、活动礼赠。
                        </p>
                      </div>
                      <div className="rounded-[1.25rem] bg-white px-4 py-3 shadow-[0_8px_18px_rgba(76,96,81,0.06)]">
                        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                          买完能看到
                        </p>
                        <p className="mt-2 text-sm leading-6 text-foreground/78">
                          订单记录和项目反馈。
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <section className="mt-5">
              <div className="mb-3 flex items-end justify-between gap-3">
                <div>
                  <p className="section-kicker">Selected Goods</p>
                  <h3 className="section-title">本周精选</h3>
                  <p className="section-copy">
                    先看看几件值得入手的。
                  </p>
                </div>
                <Link href="/shop" className="text-sm font-semibold text-primary">
                  全部商品 →
                </Link>
              </div>

              <div className="grid gap-3">
                {featuredProducts.map((product) => (
                  <article key={product.slug} className="soft-card overflow-hidden p-3">
                    <div className="flex gap-3">
                      <Image
                        src={realPhotoMap[product.slug] ?? productCoverMap[product.slug] ?? "/covers/notebook.svg"}
                        alt={`${product.name} 商品照片`}
                        width={240}
                        height={240}
                        className="aspect-square h-24 w-24 rounded-[1.2rem] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                          {product.category}
                        </p>
                        <h4 className="mt-2 text-pretty text-[1.1rem] leading-6 font-bold text-foreground">
                          {product.name}
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-foreground/70">
                          {product.description}
                        </p>
                        <div className="mt-3 flex items-center justify-between gap-3">
                          <strong className="text-xl font-black text-primary">¥{product.price}</strong>
                          <Link href={`/products/${product.slug}`} className="text-sm font-semibold text-primary">
                            查看详情 →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-5">
              <div className="mb-3">
                <p className="section-kicker">Impact</p>
                <h3 className="section-title">支持中的公益项目</h3>
                <p className="section-copy">
                  先看这笔订单大致会流向哪里。
                </p>
              </div>

              <div className="grid gap-3">
                {impactProjects.slice(0, 2).map((project) => (
                  <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    className="soft-card block overflow-hidden p-3"
                  >
                    <Image
                      src={realPhotoMap[project.slug] ?? realPhotoMap.hero}
                      alt={`${project.name} 项目封面图`}
                      width={900}
                      height={520}
                      className="aspect-[16/10] w-full rounded-[1rem] object-cover"
                    />
                    <p className="mt-3 text-sm font-semibold text-foreground">{project.name}</p>
                    <p className="mt-2 text-sm font-medium text-primary">{project.progress}</p>
                    <p className="mt-2 text-sm leading-6 text-foreground/70">{project.description}</p>
                  </Link>
                ))}
              </div>

              <div className="mt-4 rounded-[1.5rem] border border-border bg-[#f7f8f2] p-4">
                <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  商品与项目的对应示例
                </p>
                <div className="mt-3 grid gap-2">
                  {products.slice(0, 2).map((product) => {
                  const supportRoute = getSupportRouteByCategory(product.category);

                  return (
                    <Link
                      key={`${product.slug}-support`}
                      href={`/projects/${supportRoute?.projectSlug ?? ""}`}
                      className="flex items-start justify-between gap-3 rounded-[1.1rem] bg-white px-4 py-3 transition hover:bg-secondary/45"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground">
                          {product.name} → {supportRoute?.projectName}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-foreground/62">
                          {product.category}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-semibold text-primary">查看</span>
                    </Link>
                  );
                  })}
                </div>
                <Link href="/projects" className="mt-3 inline-flex text-sm font-semibold text-primary">
                  查看全部公益项目 →
                </Link>
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}
