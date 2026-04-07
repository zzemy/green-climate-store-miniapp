import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { userActions, userOrders, userProfile } from "@/lib/user";

export function ProfileDashboard() {
  return (
    <section className="paper-panel rounded-[1.9rem] p-4">
      <div className="grid gap-4">
        <div className="editorial-dark rounded-[1.75rem] p-6 shadow-[0_18px_48px_rgba(79,95,77,0.18)]">
          <p className="text-sm tracking-[0.25em] uppercase text-white/70">Profile</p>
          <h1 className="mt-3 text-[1.9rem] leading-[1.25] font-black">{userProfile.name}</h1>
          <p className="mt-2 text-sm text-white/85">{userProfile.level}</p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white/12 p-4">
              <p className="text-xs text-white/65">绿色积分</p>
              <p className="mt-2 text-base leading-5 font-semibold">{userProfile.greenPoints}</p>
            </div>
            <div className="rounded-2xl bg-white/12 p-4">
              <p className="text-xs text-white/65">累计减碳</p>
              <p className="mt-2 text-base leading-5 font-semibold">{userProfile.carbonReduction}</p>
            </div>
            <div className="rounded-2xl bg-white/12 p-4">
              <p className="text-xs text-white/65">加入天数</p>
              <p className="mt-2 text-base leading-5 font-semibold">{userProfile.joinedDays}</p>
            </div>
          </div>
        </div>

        <div className="soft-card overflow-hidden p-3">
          <div className="relative">
            <Image
              src="/editorial-community.svg"
              alt="绿色公益用户中心插画"
              width={1200}
              height={900}
              sizes="(max-width: 640px) 100vw, 50vw"
              className="h-full min-h-56 w-full rounded-[1.5rem] object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#243325]/34 to-transparent" />
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4">
        <section className="soft-card p-6">
          <p className="section-kicker">常用入口</p>
          <div className="mt-4 grid gap-3">
            {userActions.map((action) => (
              <article key={action.title} className="rounded-[1.25rem] bg-secondary/60 p-4">
                <h2 className="text-base font-bold text-foreground">{action.title}</h2>
                <p className="mt-2 text-pretty text-sm leading-7 text-foreground/70">{action.description}</p>
                <Link
                  href={action.href}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                >
                  立即查看 <span aria-hidden>→</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <aside className="tinted-card p-6">
          <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">用户中心说明</p>
          <p className="mt-3 text-sm leading-7 text-foreground/72">
            用户中心后续可继续接入登录、收货地址、优惠券、积分任务与公益勋章，让参与感更完整。
          </p>
          <div className="mt-5 flex flex-col gap-3">
            <Button asChild className="rounded-full">
              <Link href="/cart">前往购物车</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full bg-white/92">
              <Link href="/orders">查看我的订单</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full bg-white/92">
              <Link href="/#impact">查看公益成效</Link>
            </Button>
          </div>
        </aside>
      </div>

      <section className="mt-6 soft-card p-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="section-kicker">最近订单</p>
            <p className="section-copy mt-1">看看最近支持过哪些绿色商品与公益联名。</p>
          </div>
          <Link href="/orders" className="text-sm font-semibold text-primary">
            全部订单 →
          </Link>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          {userOrders.map((order) => (
            <article key={order.id} className="rounded-[1.25rem] bg-[#fafbf7] px-4 py-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-foreground">{order.title}</h3>
                  <p className="mt-1 text-sm text-foreground/70">订单号：{order.id}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-sm font-semibold text-primary">{order.status}</p>
                  <p className="mt-1 text-base font-bold text-foreground">{order.amount}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
